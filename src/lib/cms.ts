import { unstable_noStore as noStore } from "next/cache";
import { prisma } from "./prisma";

export async function getWebsiteSettings() {
  noStore();
  return prisma.websiteSettings.findUnique({ where: { id: "default" } });
}

export async function getNavigationItems(location: "header" | "footer") {
  noStore();
  return prisma.navigationItem.findMany({
    where: { location, isPublished: true },
    orderBy: { sortOrder: "asc" },
  });
}

export async function getSocialLinks() {
  noStore();
  return prisma.socialLink.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: "asc" },
  });
}

export async function getHomepageData() {
  noStore();
  const [
    settings,
    homepage,
    services,
    featuredProject,
    projects,
    experiences,
    skillCategories,
    certificates,
    education,
    testimonials,
  ] = await Promise.all([
    prisma.websiteSettings.findUnique({ where: { id: "default" } }),
    prisma.homepageContent.findUnique({ where: { id: "default" } }),
    prisma.service.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.project.findFirst({
      where: { isPublished: true, isFeatured: true },
      include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.project.findMany({
      where: { isPublished: true },
      include: { category: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.experience.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.skillCategory.findMany({
      where: { isPublished: true },
      include: {
        skills: { where: { isPublished: true }, orderBy: { sortOrder: "asc" } },
      },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.certificate.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.education.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.testimonial.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  return {
    settings,
    homepage,
    services,
    featuredProject,
    projects,
    experiences,
    skillCategories,
    certificates,
    education,
    testimonials,
  };
}

export async function getAboutData() {
  noStore();
  const [about, experiences, projects, skillCategories] = await Promise.all([
    prisma.aboutContent.findUnique({ where: { id: "default" } }),
    prisma.experience.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.project.findMany({
      where: { isPublished: true },
      include: { category: true },
      orderBy: { sortOrder: "asc" },
      take: 4,
    }),
    prisma.skillCategory.findMany({
      where: { isPublished: true },
      include: {
        skills: { where: { isPublished: true }, orderBy: { sortOrder: "asc" } },
      },
      orderBy: { sortOrder: "asc" },
    }),
  ]);
  return { about, experiences, projects, skillCategories };
}

export async function getServicesData() {
  noStore();
  return prisma.service.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: "asc" },
  });
}

export async function getServiceBySlug(slug: string) {
  noStore();
  return prisma.service.findFirst({
    where: { slug, isPublished: true },
  });
}

export async function getPortfolioData() {
  noStore();
  const [categories, projects] = await Promise.all([
    prisma.projectCategory.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.project.findMany({
      where: { isPublished: true },
      include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
      orderBy: { sortOrder: "asc" },
    }),
  ]);
  return { categories, projects };
}

export async function getProjectBySlug(slug: string) {
  noStore();
  return prisma.project.findFirst({
    where: { slug, isPublished: true },
    include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
  });
}

export async function getExperiencesData() {
  noStore();
  return prisma.experience.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: "asc" },
  });
}

export async function getSkillsData() {
  noStore();
  return prisma.skillCategory.findMany({
    where: { isPublished: true },
    include: {
      skills: { where: { isPublished: true }, orderBy: { sortOrder: "asc" } },
    },
    orderBy: { sortOrder: "asc" },
  });
}

export async function getEducationData() {
  noStore();
  return prisma.education.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: "asc" },
  });
}

export async function getCertificatesData() {
  noStore();
  return prisma.certificate.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: "asc" },
  });
}

export async function getWebsiteManagementData() {
  noStore();
  return prisma.websiteManagementContent.findUnique({ where: { id: "default" } });
}
