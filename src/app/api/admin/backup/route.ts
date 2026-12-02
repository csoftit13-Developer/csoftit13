import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedAdmin, logAdminActivity } from "@/lib/auth";
import { exportDatabaseSnapshot } from "../../../../../scripts/backup-db";

export async function GET(req: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const snapshot = await exportDatabaseSnapshot();
  await logAdminActivity({
    adminId: admin.sub,
    action: "DATABASE_BACKUP_EXPORT",
    entityType: "Backup",
    details: "Exported full CMS JSON snapshot.",
    req,
  });

  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  return new NextResponse(JSON.stringify(snapshot, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="csoft-cms-backup-${stamp}.json"`,
      "Cache-Control": "no-store",
    },
  });
}

export async function POST() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const counts = await Promise.all([
    prisma.service.count(),
    prisma.project.count(),
    prisma.experience.count(),
    prisma.certificate.count(),
    prisma.contactEnquiry.count(),
    prisma.media.count(),
  ]);
  return NextResponse.json({
    counts: {
      services: counts[0],
      projects: counts[1],
      experiences: counts[2],
      certificates: counts[3],
      enquiries: counts[4],
      media: counts[5],
    },
  });
}
