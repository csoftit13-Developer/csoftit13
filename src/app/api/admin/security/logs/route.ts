import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [adminDetails, activityLogs, loginAttempts] = await Promise.all([
    prisma.masterAdmin.findUnique({
      where: { id: admin.sub },
      select: {
        id: true,
        username: true,
        email: true,
        displayName: true,
        lastLoginAt: true,
        lastLoginIp: true,
        createdAt: true,
        updatedAt: true,
      },
    }),
    prisma.adminActivityLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    }),
    prisma.loginAttempt.findMany({
      orderBy: { createdAt: "desc" },
      take: 30,
    }),
  ]);

  return NextResponse.json({ admin: adminDetails, activityLogs, loginAttempts });
}
