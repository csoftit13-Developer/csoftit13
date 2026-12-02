import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import { prisma } from "./prisma";
import {
  generateCsrfToken,
  getClientIp,
  getSessionSecretBytes,
  verifyCsrfToken,
  verifySameOrigin,
} from "./security";

export const ADMIN_COOKIE_NAME = "csoft_admin_session";
export const CSRF_COOKIE_NAME = "csoft_csrf_token";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours
const MAX_LOGIN_ATTEMPTS_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_FAILED_ATTEMPTS = 5;

export interface AdminSessionPayload {
  sub: string;
  username: string;
  email: string;
  displayName: string;
  sessionVersion: number;
  nonce: string;
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export async function createAdminSessionCookies(admin: {
  id: string;
  username: string;
  email: string;
  displayName: string;
  sessionVersion: number;
}) {
  const nonce = crypto.randomBytes(16).toString("hex");
  const csrfToken = generateCsrfToken(nonce);
  const secret = getSessionSecretBytes();

  const token = await new SignJWT({
    username: admin.username,
    email: admin.email,
    displayName: admin.displayName,
    sessionVersion: admin.sessionVersion,
    nonce,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(admin.id)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(secret);

  const secure = process.env.COOKIE_SECURE === "true";
  const cookieStore = await cookies();

  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });

  cookieStore.set(CSRF_COOKIE_NAME, csrfToken, {
    httpOnly: false, // Read by CMS client to attach X-CSRF-Token header
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });

  return { csrfToken };
}

export async function clearAdminSessionCookies() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
  cookieStore.delete(CSRF_COOKIE_NAME);
}

export async function getAuthenticatedAdmin(): Promise<AdminSessionPayload | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!token) return null;

    const { payload } = await jwtVerify(token, getSessionSecretBytes());
    const sub = payload.sub;
    const sessionVersion = Number(payload.sessionVersion);
    const nonce = String(payload.nonce ?? "");
    if (!sub || !nonce || !Number.isFinite(sessionVersion)) return null;

    const admin = await prisma.masterAdmin.findUnique({
      where: { id: sub },
      select: {
        id: true,
        username: true,
        email: true,
        displayName: true,
        sessionVersion: true,
      },
    });
    if (!admin || admin.sessionVersion !== sessionVersion) {
      return null;
    }

    return {
      sub: admin.id,
      username: admin.username,
      email: admin.email,
      displayName: admin.displayName,
      sessionVersion: admin.sessionVersion,
      nonce,
    };
  } catch {
    return null;
  }
}

export async function requireAdminMutation(req: NextRequest): Promise<{
  ok: true;
  admin: AdminSessionPayload;
} | {
  ok: false;
  status: number;
  error: string;
}> {
  if (!verifySameOrigin(req)) {
    return { ok: false, status: 403, error: "Invalid request origin." };
  }

  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return { ok: false, status: 401, error: "Authentication required." };
  }

  const csrfHeader = req.headers.get("x-csrf-token");
  if (!verifyCsrfToken(admin.nonce, csrfHeader)) {
    return { ok: false, status: 403, error: "Invalid or missing CSRF token." };
  }

  return { ok: true, admin };
}

export async function checkLoginRateLimit(ipAddress: string): Promise<{
  allowed: boolean;
  retryAfterSeconds: number;
}> {
  const windowStart = new Date(Date.now() - MAX_LOGIN_ATTEMPTS_WINDOW_MS);
  const recentFailures = await prisma.loginAttempt.count({
    where: {
      ipAddress,
      success: false,
      createdAt: { gte: windowStart },
    },
  });

  if (recentFailures >= MAX_FAILED_ATTEMPTS) {
    return { allowed: false, retryAfterSeconds: 900 };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export async function recordLoginAttempt(
  req: NextRequest,
  identifier: string,
  success: boolean
) {
  const ipAddress = getClientIp(req);
  await prisma.loginAttempt.create({
    data: {
      ipAddress,
      identifier: identifier.slice(0, 120),
      success,
    },
  });
}

export async function logAdminActivity(params: {
  adminId: string;
  action: string;
  entityType?: string;
  entityId?: string;
  details?: string;
  req?: NextRequest;
}) {
  try {
    await prisma.adminActivityLog.create({
      data: {
        adminId: params.adminId,
        action: params.action,
        entityType: params.entityType ?? "",
        entityId: params.entityId ?? "",
        details: params.details ?? "",
        ipAddress: params.req ? getClientIp(params.req) : "cli",
        userAgent: params.req?.headers.get("user-agent")?.slice(0, 240) ?? "",
      },
    });
  } catch {
    // Non-fatal logging failure
  }
}
