import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  createAdminSessionCookies,
  hashPassword,
  logAdminActivity,
  requireAdminMutation,
  verifyPassword,
} from "@/lib/auth";
import { changePasswordSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  const auth = await requireAdminMutation(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = await req.json();
  const parsed = changePasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid password input." },
      { status: 400 }
    );
  }

  const admin = await prisma.masterAdmin.findUnique({
    where: { id: auth.admin.sub },
  });
  if (!admin) {
    return NextResponse.json({ error: "Account not found." }, { status: 404 });
  }

  const matches = await verifyPassword(parsed.data.currentPassword, admin.passwordHash);
  if (!matches) {
    return NextResponse.json(
      { error: "Current password is incorrect." },
      { status: 400 }
    );
  }

  const newHash = await hashPassword(parsed.data.newPassword);
  const updated = await prisma.masterAdmin.update({
    where: { id: admin.id },
    data: {
      passwordHash: newHash,
      sessionVersion: { increment: 1 },
    },
  });

  const { csrfToken } = await createAdminSessionCookies(updated);
  await logAdminActivity({
    adminId: updated.id,
    action: "PASSWORD_CHANGED",
    entityType: "MasterAdmin",
    entityId: updated.id,
    details: "Master Admin password updated; prior sessions invalidated.",
    req,
  });

  return NextResponse.json({ ok: true, csrfToken });
}
