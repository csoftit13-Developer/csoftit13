import { cache } from "react";
import { unstable_cache } from "next/cache";
import { prisma } from "./prisma";

const REVALIDATE_SECONDS = 300;
const CMS_TAGS = ["cms"];

export const getWebsiteSettings = cache(
  unstable_cache(
    async () => {
      return prisma.websiteSettings.findUnique({ where: { id: "default" } });
    },
    ["cms-website-settings"],
    { revalidate: REVALIDATE_SECONDS, tags: CMS_TAGS }
  )
);

export const getNavigationItems = cache(
  unstable_cache(
    async (location: "header" | "footer") => {
      return prisma.navigationItem.findMany({
        where: { location, isPublished: true },
        orderBy: { sortOrder: "asc" },
      });
    },
    ["cms-navigation-items"],
    { revalidate: REVALIDATE_SECONDS, tags: CMS_TAGS }
  )
);

export const getSocialLinks = cache(
  unstable_cache(
    async () => {
      return prisma.socialLink.findMany({
        where: { isPublished: true },
        orderBy: { sortOrder: "asc" },
      });
    },
    ["cms-social-links"],
    { revalidate: REVALIDATE_SECONDS, tags: CMS_TAGS }
  )
);

export const getHomepageData = cache(
  unstable_cache(
    async () => {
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
    },
    ["cms-homepage-data"],
    { revalidate: REVALIDATE_SECONDS, tags: CMS_TAGS }
  )
);

export const getAboutData = cache(
  unstable_cache(
    async () => {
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
    },
    ["cms-about-data"],
    { revalidate: REVALIDATE_SECONDS, tags: CMS_TAGS }
  )
);

export const getServicesData = cache(
  unstable_cache(
    async () => {
      return prisma.service.findMany({
        where: { isPublished: true },
        orderBy: { sortOrder: "asc" },
      });
    },
    ["cms-services-data"],
    { revalidate: REVALIDATE_SECONDS, tags: CMS_TAGS }
  )
);

export const getServiceBySlug = cache(
  unstable_cache(
    async (slug: string) => {
      return prisma.service.findFirst({
        where: { slug, isPublished: true },
      });
    },
    ["cms-service-by-slug"],
    { revalidate: REVALIDATE_SECONDS, tags: CMS_TAGS }
  )
);

export const getPortfolioData = cache(
  unstable_cache(
    async () => {
      const [categories, projects] = await Promise.all([
        prisma.projectCategory.findMany({ orderBy: { sortOrder: "asc" } }),
        prisma.project.findMany({
          where: { isPublished: true },
          include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
          orderBy: { sortOrder: "asc" },
        }),
      ]);
      return { categories, projects };
    },
    ["cms-portfolio-data"],
    { revalidate: REVALIDATE_SECONDS, tags: CMS_TAGS }
  )
);

export const getProjectBySlug = cache(
  unstable_cache(
    async (slug: string) => {
      return prisma.project.findFirst({
        where: { slug, isPublished: true },
        include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
      });
    },
    ["cms-project-by-slug"],
    { revalidate: REVALIDATE_SECONDS, tags: CMS_TAGS }
  )
);

export const getExperiencesData = cache(
  unstable_cache(
    async () => {
      return prisma.experience.findMany({
        where: { isPublished: true },
        orderBy: { sortOrder: "asc" },
      });
    },
    ["cms-experiences-data"],
    { revalidate: REVALIDATE_SECONDS, tags: CMS_TAGS }
  )
);

export const getSkillsData = cache(
  unstable_cache(
    async () => {
      return prisma.skillCategory.findMany({
        where: { isPublished: true },
        include: {
          skills: { where: { isPublished: true }, orderBy: { sortOrder: "asc" } },
        },
        orderBy: { sortOrder: "asc" },
      });
    },
    ["cms-skills-data"],
    { revalidate: REVALIDATE_SECONDS, tags: CMS_TAGS }
  )
);

export const getEducationData = cache(
  unstable_cache(
    async () => {
      return prisma.education.findMany({
        where: { isPublished: true },
        orderBy: { sortOrder: "asc" },
      });
    },
    ["cms-education-data"],
    { revalidate: REVALIDATE_SECONDS, tags: CMS_TAGS }
  )
);

export const getCertificatesData = cache(
  unstable_cache(
    async () => {
      return prisma.certificate.findMany({
        where: { isPublished: true },
        orderBy: { sortOrder: "asc" },
      });
    },
    ["cms-certificates-data"],
    { revalidate: REVALIDATE_SECONDS, tags: CMS_TAGS }
  )
);

export const getWebsiteManagementData = cache(
  unstable_cache(
    async () => {
      return prisma.websiteManagementContent.findUnique({ where: { id: "default" } });
    },
    ["cms-website-management"],
    { revalidate: REVALIDATE_SECONDS, tags: CMS_TAGS }
  )
);
