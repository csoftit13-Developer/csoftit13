import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function exportDatabaseSnapshot() {
  const [
    websiteSettings,
    homepageContent,
    aboutContent,
    websiteManagementContent,
    services,
    projectCategories,
    projects,
    projectImages,
    experiences,
    skillCategories,
    skills,
    education,
    certificates,
    testimonials,
    contactEnquiries,
    media,
    seoSettings,
    navigationItems,
    socialLinks,
  ] = await Promise.all([
    prisma.websiteSettings.findMany(),
    prisma.homepageContent.findMany(),
    prisma.aboutContent.findMany(),
    prisma.websiteManagementContent.findMany(),
    prisma.service.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.projectCategory.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.project.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.projectImage.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.experience.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.skillCategory.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.skill.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.education.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.certificate.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.contactEnquiry.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.media.findMany({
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
        updatedAt: true,
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.sEOSettings.findMany({ orderBy: { pageKey: "asc" } }),
    prisma.navigationItem.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.socialLink.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return {
    exportedAt: new Date().toISOString(),
    version: "1.0.0",
    data: {
      websiteSettings,
      homepageContent,
      aboutContent,
      websiteManagementContent,
      services,
      projectCategories,
      projects,
      projectImages,
      experiences,
      skillCategories,
      skills,
      education,
      certificates,
      testimonials,
      contactEnquiries,
      media,
      seoSettings,
      navigationItems,
      socialLinks,
    },
  };
}

if (require.main === module) {
  exportDatabaseSnapshot()
    .then(async (snapshot) => {
      const backupsDir = path.join(process.cwd(), "backups");
      fs.mkdirSync(backupsDir, { recursive: true });
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      const outPath = path.join(backupsDir, `csoft-backup-${stamp}.json`);
      fs.writeFileSync(outPath, JSON.stringify(snapshot, null, 2), "utf8");
      console.log(`Backup written securely to ${outPath}`);
      await prisma.$disconnect();
    })
    .catch(async (err) => {
      console.error("Backup failed:", err);
      await prisma.$disconnect();
      process.exit(1);
    });
}
