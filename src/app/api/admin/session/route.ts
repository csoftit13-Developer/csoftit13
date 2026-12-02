import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { generateCsrfToken } from "@/lib/security";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({
    authenticated: true,
    csrfToken: generateCsrfToken(admin.nonce),
    admin: {
      id: admin.sub,
      username: admin.username,
      email: admin.email,
      displayName: admin.displayName,
    },
  });
}
