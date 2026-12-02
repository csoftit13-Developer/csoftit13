import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logAdminActivity, requireAdminMutation } from "@/lib/auth";
import { ALLOWED_UPLOAD_TYPES, MAX_UPLOAD_BYTES } from "@/lib/security";

export async function POST(req: NextRequest) {
  const auth = await requireAdminMutation(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const category = String(formData.get("category") || "general")
      .trim()
      .slice(0, 60);
    const title = String(formData.get("title") || "").trim().slice(0, 140);
    const altText = String(formData.get("altText") || "").trim().slice(0, 200);

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: "File size must be between 1 byte and 4 MB." },
        { status: 400 }
      );
    }

    const typeSpec = ALLOWED_UPLOAD_TYPES[file.type];
    if (!typeSpec) {
      return NextResponse.json(
        {
          error:
            "Unsupported file type. Allowed formats: PNG, JPEG, WebP, and PDF.",
        },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    if (!typeSpec.magic(buffer)) {
      return NextResponse.json(
        { error: "File content signature does not match declared MIME type." },
        { status: 400 }
      );
    }

    const safeFilename = `${crypto.randomUUID()}${typeSpec.ext}`;
    const url = `/api/uploads/${safeFilename}`;

    const media = await prisma.media.create({
      data: {
        filename: safeFilename,
        originalName: file.name.slice(0, 200),
        url,
        mimeType: file.type,
        sizeBytes: buffer.length,
        data: buffer,
        category: category || "general",
        title: title || file.name.slice(0, 140),
        altText: altText || file.name.slice(0, 200),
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
      action: "MEDIA_UPLOADED",
      entityType: "Media",
      entityId: media.id,
      details: `Uploaded ${media.originalName} (${media.mimeType}, ${media.sizeBytes} bytes)`,
      req,
    });

    return NextResponse.json({ ok: true, media });
  } catch (err) {
    console.error("Upload failed:", err);
    return NextResponse.json({ error: "File upload failed." }, { status: 500 });
  }
}
