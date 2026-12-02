import { NextRequest, NextResponse } from "next/server";
import {
  clearAdminSessionCookies,
  logAdminActivity,
  requireAdminMutation,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  const auth = await requireAdminMutation(req);
  if (auth.ok) {
    await logAdminActivity({
      adminId: auth.admin.sub,
      action: "LOGOUT",
      entityType: "MasterAdmin",
      entityId: auth.admin.sub,
      details: "Master Admin signed out.",
      req,
    });
  }
  await clearAdminSessionCookies();
  return NextResponse.json({ ok: true });
}
