import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextRequest } from "next/server";

const SAFE_URL_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

export function getSessionSecretBytes(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("SESSION_SECRET must be set to at least 32 characters in production.");
    }
    // Deterministic dev-only fallback derived from DATABASE_URL or process path if not yet set
    const fallback = crypto
      .createHash("sha256")
      .update(`csoft-dev-secret:${process.cwd()}`)
      .digest("hex");
    return new TextEncoder().encode(fallback);
  }
  return new TextEncoder().encode(secret);
}

export function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) {
    return fwd.split(",")[0]?.trim().slice(0, 64) || "unknown";
  }
  const realIp = req.headers.get("x-real-ip");
  return realIp?.trim().slice(0, 64) || "127.0.0.1";
}

export function hashIp(ip: string): string {
  return crypto.createHash("sha256").update(ip).digest("hex").slice(0, 24);
}

export function generateCsrfToken(sessionNonce: string): string {
  const key = Buffer.from(getSessionSecretBytes());
  return crypto.createHmac("sha256", key).update(`csrf:${sessionNonce}`).digest("hex");
}

export function verifyCsrfToken(sessionNonce: string, providedToken: string | null): boolean {
  if (!providedToken || !sessionNonce) return false;
  const expected = generateCsrfToken(sessionNonce);
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(providedToken, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function verifySameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin) return true; // Same-origin or server-to-server non-browser call
  if (!host) return false;
  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
}

export function sanitizeSafeUrl(rawUrl: string | null | undefined, fallback = ""): string {
  if (!rawUrl) return fallback;
  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (SAFE_URL_PROTOCOLS.has(parsed.protocol)) {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function isValidSlug(value: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export const ALLOWED_UPLOAD_TYPES: Record<
  string,
  { ext: string; magic: (buf: Buffer) => boolean }
> = {
  "image/png": {
    ext: ".png",
    magic: (buf) =>
      buf.length >= 8 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47,
  },
  "image/jpeg": {
    ext: ".jpg",
    magic: (buf) =>
      buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff,
  },
  "image/webp": {
    ext: ".webp",
    magic: (buf) =>
      buf.length >= 12 &&
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP",
  },
  "application/pdf": {
    ext: ".pdf",
    magic: (buf) => buf.length >= 4 && buf.subarray(0, 4).toString("ascii") === "%PDF",
  },
};

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB (Vercel-compatible)

export function getUploadStorageDir(): string {
  const dir = path.join(process.cwd(), "storage", "uploads");
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export function isSafeStorageFilename(name: string): boolean {
  return /^[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp|pdf)$/.test(name);
}
