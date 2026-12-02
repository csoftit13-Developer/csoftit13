import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logAdminActivity, requireAdminMutation } from "@/lib/auth";
import { getUploadStorageDir, isSafeStorageFilename } from "@/lib/security";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminMutation(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await params;
  const body = await req.json();
  const updated = await prisma.media.update({
    where: { id },
    data: {
      title: String(body.title ?? "").trim().slice(0, 140),
      altText: String(body.altText ?? "").trim().slice(0, 200),
      category: String(body.category ?? "general").trim().slice(0, 60),
    },
    select: {
      id: true,
      filename: true,
      originalName: true,
      url: true,
      mimeType: true,
      sizeBytes: true,
      category: true,
      altText: true,
      title: true,
      createdAt: true,
    },
  });

  await logAdminActivity({
    adminId: auth.admin.sub,
    action: "MEDIA_UPDATED",
    entityType: "Media",
    entityId: id,
    details: `Updated metadata for ${updated.originalName}`,
    req,
  });

  return NextResponse.json({ ok: true, media: updated });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminMutation(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await params;
  const existing = await prisma.media.findUnique({
    where: { id },
    select: { id: true, filename: true, originalName: true },
  });
  if (!existing) {
    return NextResponse.json({ error: "Media not found." }, { status: 404 });
  }

  if (isSafeStorageFilename(existing.filename)) {
    const filePath = path.join(getUploadStorageDir(), existing.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }

  await prisma.media.delete({ where: { id } });
  await logAdminActivity({
    adminId: auth.admin.sub,
    action: "MEDIA_DELETED",
    entityType: "Media",
    entityId: id,
    details: `Deleted ${existing.originalName}`,
    req,
  });

  return NextResponse.json({ ok: true });
}
