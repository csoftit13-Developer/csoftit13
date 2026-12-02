import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  createAdminSessionCookies,
  hashPassword,
  logAdminActivity,
} from "@/lib/auth";
import { verifySameOrigin } from "@/lib/security";
import { setupAdminSchema } from "@/lib/validation";

export async function GET() {
  const count = await prisma.masterAdmin.count();
  return NextResponse.json({ setupCompleted: count > 0 });
}

export async function POST(req: NextRequest) {
  try {
    if (!verifySameOrigin(req)) {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }

    const existingCount = await prisma.masterAdmin.count();
    if (existingCount > 0) {
      return NextResponse.json(
        {
          error:
            "Master Admin is already configured. Repeat setup is disabled for security.",
        },
        { status: 403 }
      );
    }

    const body = await req.json();
    const parsed = setupAdminSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid setup inputs." },
        { status: 400 }
      );
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const admin = await prisma.masterAdmin.create({
      data: {
        username: parsed.data.username,
        email: parsed.data.email,
        displayName: parsed.data.displayName,
        passwordHash,
      },
    });

    const { csrfToken } = await createAdminSessionCookies(admin);
    await logAdminActivity({
      adminId: admin.id,
      action: "MASTER_ADMIN_INITIAL_SETUP",
      entityType: "MasterAdmin",
      entityId: admin.id,
      details: `Created Master Admin account (${admin.username})`,
      req,
    });

    return NextResponse.json({
      ok: true,
      csrfToken,
      admin: {
        id: admin.id,
        username: admin.username,
        email: admin.email,
        displayName: admin.displayName,
      },
    });
  } catch (err) {
    console.error("Admin setup error:", err);
    return NextResponse.json(
      { error: "Failed to complete Master Admin setup." },
      { status: 500 }
    );
  }
}
