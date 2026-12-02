import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  checkLoginRateLimit,
  createAdminSessionCookies,
  logAdminActivity,
  recordLoginAttempt,
  verifyPassword,
} from "@/lib/auth";
import { getClientIp, verifySameOrigin } from "@/lib/security";
import { loginSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    if (!verifySameOrigin(req)) {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }

    const ip = getClientIp(req);
    const rate = await checkLoginRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many failed login attempts. Please wait 15 minutes before trying again.",
        },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter valid login credentials." },
        { status: 400 }
      );
    }

    const { identifier, password } = parsed.data;
    const admin = await prisma.masterAdmin.findFirst({
      where: {
        OR: [{ username: identifier }, { email: identifier }],
      },
    });

    if (!admin) {
      await recordLoginAttempt(req, identifier, false);
      return NextResponse.json(
        { error: "Invalid username/email or password." },
        { status: 401 }
      );
    }

    if (admin.lockedUntil && admin.lockedUntil > new Date()) {
      return NextResponse.json(
        {
          error:
            "Account temporarily locked due to repeated failed attempts. Please try again later.",
        },
        { status: 423 }
      );
    }

    const valid = await verifyPassword(password, admin.passwordHash);
    if (!valid) {
      const nextFailures = admin.failedLoginCount + 1;
      await prisma.masterAdmin.update({
        where: { id: admin.id },
        data: {
          failedLoginCount: nextFailures,
          lockedUntil:
            nextFailures >= 5 ? new Date(Date.now() + 15 * 60 * 1000) : null,
        },
      });
      await recordLoginAttempt(req, identifier, false);
      await logAdminActivity({
        adminId: admin.id,
        action: "LOGIN_FAILED",
        entityType: "MasterAdmin",
        entityId: admin.id,
        details: `Failed login attempt #${nextFailures}`,
        req,
      });
      return NextResponse.json(
        { error: "Invalid username/email or password." },
        { status: 401 }
      );
    }

    await prisma.masterAdmin.update({
      where: { id: admin.id },
      data: {
        failedLoginCount: 0,
        lockedUntil: null,
        lastLoginAt: new Date(),
        lastLoginIp: ip,
      },
    });

    await recordLoginAttempt(req, identifier, true);
    const { csrfToken } = await createAdminSessionCookies(admin);
    await logAdminActivity({
      adminId: admin.id,
      action: "LOGIN_SUCCESS",
      entityType: "MasterAdmin",
      entityId: admin.id,
      details: "Master Admin signed in.",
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
    console.error("Login error:", err);
    return NextResponse.json({ error: "Authentication failed." }, { status: 500 });
  }
}
