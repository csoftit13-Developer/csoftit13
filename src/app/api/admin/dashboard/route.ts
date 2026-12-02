import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [
    publishedProjects,
    draftProjects,
    publishedServices,
    draftServices,
    totalEnquiries,
    unreadEnquiries,
    certificatesCount,
    mediaCount,
    recentEnquiries,
    recentActivity,
    settings,
  ] = await Promise.all([
    prisma.project.count({ where: { isPublished: true } }),
    prisma.project.count({ where: { isPublished: false } }),
    prisma.service.count({ where: { isPublished: true } }),
    prisma.service.count({ where: { isPublished: false } }),
    prisma.contactEnquiry.count(),
    prisma.contactEnquiry.count({ where: { status: "unread" } }),
    prisma.certificate.count(),
    prisma.media.count(),
    prisma.contactEnquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
    prisma.adminActivityLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    prisma.websiteSettings.findUnique({ where: { id: "default" } }),
  ]);

  return NextResponse.json({
    stats: {
      publishedProjects,
      draftProjects,
      publishedServices,
      draftServices,
      totalEnquiries,
      unreadEnquiries,
      certificatesCount,
      mediaCount,
    },
    recentEnquiries,
    recentActivity,
    websiteStatus: {
      brandName: settings?.brandName || "CSoft IT Solutions",
      activeTheme: settings?.activeTheme || "light",
      updatedAt: settings?.updatedAt,
    },
  });
}
