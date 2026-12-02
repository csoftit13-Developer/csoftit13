import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUploadStorageDir, isSafeStorageFilename } from "@/lib/security";

const MIME_BY_EXT: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  const { filename } = await params;
  if (!isSafeStorageFilename(filename)) {
    return NextResponse.json({ error: "Invalid file name." }, { status: 400 });
  }

  const record = await prisma.media.findUnique({
    where: { filename },
    select: { data: true, mimeType: true },
  });

  const ext = path.extname(filename).toLowerCase();
  let fileBuf: Uint8Array | null = record?.data ?? null;

  if (!fileBuf) {
    const filePath = path.join(getUploadStorageDir(), filename);
    if (fs.existsSync(filePath)) {
      fileBuf = fs.readFileSync(filePath);
    }
  }

  if (!fileBuf) {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }

  const mime = record?.mimeType || MIME_BY_EXT[ext] || "application/octet-stream";

  return new NextResponse(Buffer.from(fileBuf), {
    status: 200,
    headers: {
      "Content-Type": mime,
      "Content-Length": String(fileBuf.length),
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=31536000, immutable",
      ...(ext === ".pdf" ? { "Content-Disposition": `inline; filename="${filename}"` } : {}),
    },
  });
}
