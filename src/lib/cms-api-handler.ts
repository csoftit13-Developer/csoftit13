import { prisma } from "./prisma";
import { sanitizeSafeUrl, slugify } from "./security";
import {
  certificateSchema,
  educationSchema,
  experienceSchema,
  projectSchema,
  seoSchema,
  serviceSchema,
  websiteSettingsSchema,
} from "./validation";

export type CmsResource =
  | "settings"
  | "homepage"
  | "about"
  | "website-management"
  | "services"
  | "projects"
  | "project-categories"
  | "experiences"
  | "skill-categories"
  | "skills"
  | "education"
  | "certificates"
  | "testimonials"
  | "enquiries"
  | "seo"
  | "navigation"
  | "social";

export function isValidCmsResource(value: string): value is CmsResource {
  return [
    "settings",
    "homepage",
    "about",
    "website-management",
    "services",
    "projects",
    "project-categories",
    "experiences",
    "skill-categories",
    "skills",
    "education",
    "certificates",
    "testimonials",
    "enquiries",
    "seo",
    "navigation",
    "social",
  ].includes(value);
}

export async function listCmsResource(resource: CmsResource) {
  switch (resource) {
    case "settings":
      return prisma.websiteSettings.findUnique({ where: { id: "default" } });
    case "homepage":
      return prisma.homepageContent.findUnique({ where: { id: "default" } });
    case "about":
      return prisma.aboutContent.findUnique({ where: { id: "default" } });
    case "website-management":
      return prisma.websiteManagementContent.findUnique({ where: { id: "default" } });
    case "services":
      return prisma.service.findMany({ orderBy: { sortOrder: "asc" } });
    case "projects":
      return prisma.project.findMany({
        include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
        orderBy: { sortOrder: "asc" },
      });
    case "project-categories":
      return prisma.projectCategory.findMany({ orderBy: { sortOrder: "asc" } });
    case "experiences":
      return prisma.experience.findMany({ orderBy: { sortOrder: "asc" } });
    case "skill-categories":
      return prisma.skillCategory.findMany({
        include: { skills: { orderBy: { sortOrder: "asc" } } },
        orderBy: { sortOrder: "asc" },
      });
    case "skills":
      return prisma.skill.findMany({
        include: { category: true },
        orderBy: { sortOrder: "asc" },
      });
    case "education":
      return prisma.education.findMany({ orderBy: { sortOrder: "asc" } });
    case "certificates":
      return prisma.certificate.findMany({ orderBy: { sortOrder: "asc" } });
    case "testimonials":
      return prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
    case "enquiries":
      return prisma.contactEnquiry.findMany({ orderBy: { createdAt: "desc" } });
    case "seo":
      return prisma.sEOSettings.findMany({ orderBy: { pageKey: "asc" } });
    case "navigation":
      return prisma.navigationItem.findMany({
        orderBy: [{ location: "asc" }, { sortOrder: "asc" }],
      });
    case "social":
      return prisma.socialLink.findMany({ orderBy: { sortOrder: "asc" } });
  }
}

export async function updateSingletonResource(
  resource: "settings" | "homepage" | "about" | "website-management",
  body: Record<string, unknown>
) {
  if (resource === "settings") {
    const parsed = websiteSettingsSchema.parse(body);
    return prisma.websiteSettings.update({
      where: { id: "default" },
      data: {
        ...parsed,
        logoUrl: sanitizeSafeUrl(parsed.logoUrl, "/assets/logos/logo-primary-horizontal.svg"),
        logoCompactUrl: sanitizeSafeUrl(parsed.logoCompactUrl, "/assets/logos/logo-compact.svg"),
        logoIconUrl: sanitizeSafeUrl(parsed.logoIconUrl, "/assets/logos/logo-icon-only.svg"),
        faviconUrl: sanitizeSafeUrl(parsed.faviconUrl, "/favicon.ico"),
        ogImageUrl: sanitizeSafeUrl(parsed.ogImageUrl, "/assets/social/og-image.png"),
        linkedinUrl: sanitizeSafeUrl(parsed.linkedinUrl, "https://www.linkedin.com/in/balwantkaursundarani/"),
        activeTheme: "light", // Enforced non-negotiable light theme
      },
    });
  }

  if (resource === "homepage") {
    return prisma.homepageContent.update({
      where: { id: "default" },
      data: {
        heroHeadline: String(body.heroHeadline ?? "").trim(),
        heroSubheadline: String(body.heroSubheadline ?? "").trim(),
        heroSupportingText: String(body.heroSupportingText ?? "").trim(),
        heroPrimaryCtaLabel: String(body.heroPrimaryCtaLabel ?? "").trim(),
        heroPrimaryCtaUrl: sanitizeSafeUrl(String(body.heroPrimaryCtaUrl ?? "/portfolio"), "/portfolio"),
        heroSecondaryCtaLabel: String(body.heroSecondaryCtaLabel ?? "").trim(),
        heroSecondaryCtaUrl: sanitizeSafeUrl(String(body.heroSecondaryCtaUrl ?? "/contact"), "/contact"),
        heroTertiaryCtaLabel: String(body.heroTertiaryCtaLabel ?? "").trim(),
        heroTertiaryCtaUrl: sanitizeSafeUrl(String(body.heroTertiaryCtaUrl ?? ""), "https://www.linkedin.com/in/balwantkaursundarani/"),
        heroImageUrl: sanitizeSafeUrl(String(body.heroImageUrl ?? ""), "/assets/illustrations/hero-digital-architecture.svg"),
        introTitle: String(body.introTitle ?? "").trim(),
        introBody: String(body.introBody ?? "").trim(),
        servicesSectionTitle: String(body.servicesSectionTitle ?? "").trim(),
        servicesSectionSubtitle: String(body.servicesSectionSubtitle ?? "").trim(),
        featuredSectionTitle: String(body.featuredSectionTitle ?? "").trim(),
        featuredSectionSubtitle: String(body.featuredSectionSubtitle ?? "").trim(),
        portfolioSectionTitle: String(body.portfolioSectionTitle ?? "").trim(),
        portfolioSectionSubtitle: String(body.portfolioSectionSubtitle ?? "").trim(),
        experienceSectionTitle: String(body.experienceSectionTitle ?? "").trim(),
        skillsSectionTitle: String(body.skillsSectionTitle ?? "").trim(),
        recognitionSectionTitle: String(body.recognitionSectionTitle ?? "").trim(),
        websiteMgmtTitle: String(body.websiteMgmtTitle ?? "").trim(),
        websiteMgmtSubtitle: String(body.websiteMgmtSubtitle ?? "").trim(),
        contactCtaTitle: String(body.contactCtaTitle ?? "").trim(),
        contactCtaSubtitle: String(body.contactCtaSubtitle ?? "").trim(),
        contactCtaButtonLabel: String(body.contactCtaButtonLabel ?? "").trim(),
        sectionConfig: Array.isArray(body.sectionConfig) ? body.sectionConfig : [],
      },
    });
  }

  if (resource === "about") {
    return prisma.aboutContent.update({
      where: { id: "default" },
      data: {
        title: String(body.title ?? "").trim(),
        subtitle: String(body.subtitle ?? "").trim(),
        summary: String(body.summary ?? "").trim(),
        biography: String(body.biography ?? "").trim(),
        technicalJourney: String(body.technicalJourney ?? "").trim(),
        developmentPhilosophy: String(body.developmentPhilosophy ?? "").trim(),
        problemSolvingApproach: String(body.problemSolvingApproach ?? "").trim(),
        currentRoleTitle: String(body.currentRoleTitle ?? "").trim(),
        currentRoleOrg: String(body.currentRoleOrg ?? "").trim(),
        currentRoleSummary: String(body.currentRoleSummary ?? "").trim(),
        profileImageUrl: sanitizeSafeUrl(String(body.profileImageUrl ?? ""), "/assets/logos/logo-social-square.svg"),
        highlights: Array.isArray(body.highlights) ? body.highlights.map(String) : [],
      },
    });
  }

  return prisma.websiteManagementContent.update({
    where: { id: "default" },
    data: {
      heroTitle: String(body.heroTitle ?? "").trim(),
      heroSubtitle: String(body.heroSubtitle ?? "").trim(),
      overviewTitle: String(body.overviewTitle ?? "").trim(),
      overviewBody: String(body.overviewBody ?? "").trim(),
      processSteps: Array.isArray(body.processSteps) ? body.processSteps : [],
      supportFeatures: Array.isArray(body.supportFeatures) ? body.supportFeatures.map(String) : [],
      maintenanceWorkflow: Array.isArray(body.maintenanceWorkflow) ? body.maintenanceWorkflow : [],
      faqs: Array.isArray(body.faqs) ? body.faqs : [],
      ctaTitle: String(body.ctaTitle ?? "").trim(),
      ctaSubtitle: String(body.ctaSubtitle ?? "").trim(),
    },
  });
}

export async function createCmsItem(resource: CmsResource, body: Record<string, unknown>) {
  switch (resource) {
    case "services": {
      const parsed = serviceSchema.parse({
        ...body,
        slug: slugify(String(body.slug || body.title || "")),
      });
      return prisma.service.create({
        data: {
          ...parsed,
          illustrationUrl: sanitizeSafeUrl(parsed.illustrationUrl),
          ctaUrl: sanitizeSafeUrl(parsed.ctaUrl, "/contact"),
        },
      });
    }
    case "projects": {
      const parsed = projectSchema.parse({
        ...body,
        slug: slugify(String(body.slug || body.title || "")),
      });
      const { galleryImages, ...projectFields } = parsed;
      return prisma.project.create({
        data: {
          ...projectFields,
          officialPageUrl: sanitizeSafeUrl(projectFields.officialPageUrl),
          liveUrl: sanitizeSafeUrl(projectFields.liveUrl),
          coverImageUrl: sanitizeSafeUrl(projectFields.coverImageUrl),
          images: {
            create: galleryImages.map((img, i) => ({
              imageUrl: sanitizeSafeUrl(img.imageUrl),
              caption: img.caption || "",
              altText: img.altText || "",
              sortOrder: i + 1,
            })),
          },
        },
        include: { category: true, images: true },
      });
    }
    case "project-categories": {
      const name = String(body.name ?? "").trim();
      if (!name) throw new Error("Category name is required.");
      return prisma.projectCategory.create({
        data: {
          name,
          slug: slugify(String(body.slug || name)),
          sortOrder: Number(body.sortOrder ?? 0),
        },
      });
    }
    case "experiences": {
      const parsed = experienceSchema.parse(body);
      return prisma.experience.create({ data: parsed });
    }
    case "skill-categories": {
      const name = String(body.name ?? "").trim();
      if (!name) throw new Error("Skill category name is required.");
      return prisma.skillCategory.create({
        data: {
          name,
          slug: slugify(String(body.slug || name)),
          iconName: String(body.iconName || "Code2").trim(),
          description: String(body.description ?? "").trim(),
          sortOrder: Number(body.sortOrder ?? 0),
          isPublished: body.isPublished !== false,
        },
      });
    }
    case "skills": {
      const name = String(body.name ?? "").trim();
      const categoryId = String(body.categoryId ?? "").trim();
      if (!name || !categoryId) throw new Error("Skill name and categoryId are required.");
      return prisma.skill.create({
        data: {
          name,
          iconName: String(body.iconName || "CheckCircle2").trim(),
          categoryId,
          sortOrder: Number(body.sortOrder ?? 0),
          isPublished: body.isPublished !== false,
        },
        include: { category: true },
      });
    }
    case "education": {
      const parsed = educationSchema.parse(body);
      return prisma.education.create({ data: parsed });
    }
    case "certificates": {
      const parsed = certificateSchema.parse(body);
      return prisma.certificate.create({
        data: {
          ...parsed,
          imageUrl: sanitizeSafeUrl(parsed.imageUrl),
          fileUrl: sanitizeSafeUrl(parsed.fileUrl),
        },
      });
    }
    case "testimonials": {
      return prisma.testimonial.create({
        data: {
          authorName: String(body.authorName ?? "").trim(),
          authorRole: String(body.authorRole ?? "").trim(),
          organization: String(body.organization ?? "").trim(),
          quote: String(body.quote ?? "").trim(),
          isPublished: Boolean(body.isPublished),
          sortOrder: Number(body.sortOrder ?? 0),
        },
      });
    }
    case "seo": {
      const parsed = seoSchema.parse(body);
      return prisma.sEOSettings.upsert({
        where: { pageKey: parsed.pageKey },
        update: {
          ...parsed,
          canonicalUrl: sanitizeSafeUrl(parsed.canonicalUrl),
          ogImageUrl: sanitizeSafeUrl(parsed.ogImageUrl),
        },
        create: {
          ...parsed,
          canonicalUrl: sanitizeSafeUrl(parsed.canonicalUrl),
          ogImageUrl: sanitizeSafeUrl(parsed.ogImageUrl),
        },
      });
    }
    case "navigation": {
      return prisma.navigationItem.create({
        data: {
          label: String(body.label ?? "").trim(),
          href: sanitizeSafeUrl(String(body.href ?? "/"), "/"),
          location: body.location === "footer" ? "footer" : "header",
          isExternal: Boolean(body.isExternal),
          isPublished: body.isPublished !== false,
          sortOrder: Number(body.sortOrder ?? 0),
        },
      });
    }
    case "social": {
      return prisma.socialLink.create({
        data: {
          platform: String(body.platform ?? "").trim(),
          label: String(body.label ?? "").trim(),
          url: sanitizeSafeUrl(String(body.url ?? ""), "#"),
          iconName: String(body.iconName ?? "Link2").trim(),
          isPublished: body.isPublished !== false,
          sortOrder: Number(body.sortOrder ?? 0),
        },
      });
    }
    default:
      throw new Error(`Create is not supported for resource "${resource}".`);
  }
}

export async function updateCmsItem(
  resource: CmsResource,
  id: string,
  body: Record<string, unknown>
) {
  switch (resource) {
    case "services": {
      const existing = await prisma.service.findUnique({ where: { id } });
      if (!existing) throw new Error("Service not found.");
      const merged = { ...existing, ...body };
      const parsed = serviceSchema.parse({
        ...merged,
        slug: slugify(String(merged.slug || merged.title)),
      });
      return prisma.service.update({
        where: { id },
        data: {
          ...parsed,
          illustrationUrl: sanitizeSafeUrl(parsed.illustrationUrl),
          ctaUrl: sanitizeSafeUrl(parsed.ctaUrl, "/contact"),
        },
      });
    }
    case "projects": {
      const existing = await prisma.project.findUnique({
        where: { id },
        include: { images: true },
      });
      if (!existing) throw new Error("Project not found.");
      const merged = { ...existing, ...body };
      const parsed = projectSchema.parse({
        ...merged,
        slug: slugify(String(merged.slug || merged.title)),
        galleryImages: Array.isArray(body.galleryImages)
          ? body.galleryImages
          : existing.images.map((i) => ({
              imageUrl: i.imageUrl,
              caption: i.caption,
              altText: i.altText,
            })),
      });
      const { galleryImages, ...projectFields } = parsed;
      return prisma.$transaction(async (tx) => {
        if (Array.isArray(body.galleryImages)) {
          await tx.projectImage.deleteMany({ where: { projectId: id } });
        }
        return tx.project.update({
          where: { id },
          data: {
            ...projectFields,
            officialPageUrl: sanitizeSafeUrl(projectFields.officialPageUrl),
            liveUrl: sanitizeSafeUrl(projectFields.liveUrl),
            coverImageUrl: sanitizeSafeUrl(projectFields.coverImageUrl),
            ...(Array.isArray(body.galleryImages)
              ? {
                  images: {
                    create: galleryImages.map((img, i) => ({
                      imageUrl: sanitizeSafeUrl(img.imageUrl),
                      caption: img.caption || "",
                      altText: img.altText || "",
                      sortOrder: i + 1,
                    })),
                  },
                }
              : {}),
          },
          include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
        });
      });
    }
    case "project-categories":
      return prisma.projectCategory.update({
        where: { id },
        data: {
          name: String(body.name ?? "").trim(),
          slug: slugify(String(body.slug || body.name || "")),
          sortOrder: Number(body.sortOrder ?? 0),
        },
      });
    case "experiences": {
      const existing = await prisma.experience.findUnique({ where: { id } });
      if (!existing) throw new Error("Experience not found.");
      const parsed = experienceSchema.parse({ ...existing, ...body });
      return prisma.experience.update({ where: { id }, data: parsed });
    }
    case "skill-categories":
      return prisma.skillCategory.update({
        where: { id },
        data: {
          name: String(body.name ?? "").trim(),
          slug: slugify(String(body.slug || body.name || "")),
          iconName: String(body.iconName || "Code2").trim(),
          description: String(body.description ?? "").trim(),
          sortOrder: Number(body.sortOrder ?? 0),
          isPublished: body.isPublished !== false,
        },
      });
    case "skills":
      return prisma.skill.update({
        where: { id },
        data: {
          name: String(body.name ?? "").trim(),
          iconName: String(body.iconName || "CheckCircle2").trim(),
          categoryId: String(body.categoryId ?? "").trim(),
          sortOrder: Number(body.sortOrder ?? 0),
          isPublished: body.isPublished !== false,
        },
        include: { category: true },
      });
    case "education": {
      const existing = await prisma.education.findUnique({ where: { id } });
      if (!existing) throw new Error("Education record not found.");
      const parsed = educationSchema.parse({ ...existing, ...body });
      return prisma.education.update({ where: { id }, data: parsed });
    }
    case "certificates": {
      const existing = await prisma.certificate.findUnique({ where: { id } });
      if (!existing) throw new Error("Certificate not found.");
      const parsed = certificateSchema.parse({ ...existing, ...body });
      return prisma.certificate.update({
        where: { id },
        data: {
          ...parsed,
          imageUrl: sanitizeSafeUrl(parsed.imageUrl),
          fileUrl: sanitizeSafeUrl(parsed.fileUrl),
        },
      });
    }
    case "testimonials":
      return prisma.testimonial.update({
        where: { id },
        data: {
          authorName: String(body.authorName ?? "").trim(),
          authorRole: String(body.authorRole ?? "").trim(),
          organization: String(body.organization ?? "").trim(),
          quote: String(body.quote ?? "").trim(),
          isPublished: Boolean(body.isPublished),
          sortOrder: Number(body.sortOrder ?? 0),
        },
      });
    case "enquiries": {
      const allowedStatus = new Set(["unread", "read", "responded", "archived"]);
      const status = String(body.status ?? "read");
      if (!allowedStatus.has(status)) throw new Error("Invalid enquiry status.");
      return prisma.contactEnquiry.update({
        where: { id },
        data: {
          status,
          ...(body.adminNotes !== undefined
            ? { adminNotes: String(body.adminNotes).slice(0, 2000) }
            : {}),
        },
      });
    }
    case "seo": {
      const existing = await prisma.sEOSettings.findUnique({ where: { id } });
      if (!existing) throw new Error("SEO setting not found.");
      const parsed = seoSchema.parse({ ...existing, ...body });
      return prisma.sEOSettings.update({
        where: { id },
        data: {
          ...parsed,
          canonicalUrl: sanitizeSafeUrl(parsed.canonicalUrl),
          ogImageUrl: sanitizeSafeUrl(parsed.ogImageUrl),
        },
      });
    }
    case "navigation":
      return prisma.navigationItem.update({
        where: { id },
        data: {
          label: String(body.label ?? "").trim(),
          href: sanitizeSafeUrl(String(body.href ?? "/"), "/"),
          location: body.location === "footer" ? "footer" : "header",
          isExternal: Boolean(body.isExternal),
          isPublished: body.isPublished !== false,
          sortOrder: Number(body.sortOrder ?? 0),
        },
      });
    case "social":
      return prisma.socialLink.update({
        where: { id },
        data: {
          platform: String(body.platform ?? "").trim(),
          label: String(body.label ?? "").trim(),
          url: sanitizeSafeUrl(String(body.url ?? ""), "#"),
          iconName: String(body.iconName ?? "Link2").trim(),
          isPublished: body.isPublished !== false,
          sortOrder: Number(body.sortOrder ?? 0),
        },
      });
    default:
      throw new Error(`Update not supported for "${resource}".`);
  }
}

export async function deleteCmsItem(resource: CmsResource, id: string) {
  switch (resource) {
    case "services":
      return prisma.service.delete({ where: { id } });
    case "projects":
      return prisma.project.delete({ where: { id } });
    case "project-categories":
      return prisma.projectCategory.delete({ where: { id } });
    case "experiences":
      return prisma.experience.delete({ where: { id } });
    case "skill-categories":
      return prisma.skillCategory.delete({ where: { id } });
    case "skills":
      return prisma.skill.delete({ where: { id } });
    case "education":
      return prisma.education.delete({ where: { id } });
    case "certificates":
      return prisma.certificate.delete({ where: { id } });
    case "testimonials":
      return prisma.testimonial.delete({ where: { id } });
    case "enquiries":
      return prisma.contactEnquiry.delete({ where: { id } });
    case "seo":
      return prisma.sEOSettings.delete({ where: { id } });
    case "navigation":
      return prisma.navigationItem.delete({ where: { id } });
    case "social":
      return prisma.socialLink.delete({ where: { id } });
    default:
      throw new Error(`Delete not supported for "${resource}".`);
  }
}
