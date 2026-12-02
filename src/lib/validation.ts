import { z } from "zod";

export const loginSchema = z.object({
  identifier: z.string().trim().min(2).max(120),
  password: z.string().min(8).max(128),
});

export const setupAdminSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3)
    .max(50)
    .regex(/^[a-zA-Z0-9_.-]+$/, "Username may contain only letters, numbers, _, ., -"),
  email: z.string().trim().email().max(120),
  displayName: z.string().trim().min(2).max(100),
  password: z
    .string()
    .min(12, "Password must be at least 12 characters")
    .max(128)
    .regex(/[A-Z]/, "Must include an uppercase letter")
    .regex(/[a-z]/, "Must include a lowercase letter")
    .regex(/[0-9]/, "Must include a number")
    .regex(/[^A-Za-z0-9]/, "Must include a special character"),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(128),
  newPassword: setupAdminSchema.shape.password,
});

export const contactEnquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(120),
  phone: z.string().trim().max(30).optional().default(""),
  subject: z.string().trim().min(3, "Please enter a subject").max(160),
  serviceInterested: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().min(10, "Please provide at least 10 characters").max(4000),
  website: z.string().max(200).optional().default(""), // Honeypot spam trap
  formStartedAt: z.number().optional(),
});

export const websiteSettingsSchema = z.object({
  siteTitle: z.string().trim().min(2).max(120),
  brandName: z.string().trim().min(2).max(80),
  taglinePrimary: z.string().trim().min(2).max(160),
  taglineSecondary: z.string().trim().min(2).max(160),
  siteDescription: z.string().trim().min(10).max(500),
  logoUrl: z.string().trim().min(1).max(300),
  logoCompactUrl: z.string().trim().min(1).max(300),
  logoIconUrl: z.string().trim().min(1).max(300),
  faviconUrl: z.string().trim().min(1).max(300),
  ogImageUrl: z.string().trim().min(1).max(300),
  contactEmail: z.string().trim().email().max(120),
  linkedinUrl: z.string().trim().url().max(300),
  footerDescription: z.string().trim().min(10).max(600),
  copyrightText: z.string().trim().min(2).max(200),
  privacyPolicyText: z.string().trim().min(10).max(15000),
  termsText: z.string().trim().min(10).max(15000),
});

export const serviceSchema = z.object({
  slug: z.string().trim().min(2).max(80),
  title: z.string().trim().min(2).max(120),
  shortDescription: z.string().trim().min(5).max(400),
  fullDescription: z.string().trim().min(10).max(8000),
  iconName: z.string().trim().min(1).max(60),
  illustrationUrl: z.string().trim().max(300).optional().default(""),
  benefits: z.array(z.string().trim().min(1).max(200)).max(20),
  technologies: z.array(z.string().trim().min(1).max(80)).max(30),
  ctaLabel: z.string().trim().min(1).max(60).default("Discuss This Service"),
  ctaUrl: z.string().trim().min(1).max(200).default("/contact"),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  sortOrder: z.number().int().min(0).max(9999).default(0),
});

export const projectSchema = z.object({
  slug: z.string().trim().min(2).max(90),
  title: z.string().trim().min(2).max(160),
  shortDescription: z.string().trim().min(5).max(500),
  fullDescription: z.string().trim().min(10).max(12000),
  overview: z.string().trim().max(6000).optional().default(""),
  purpose: z.string().trim().max(4000).optional().default(""),
  academicContext: z.string().trim().max(4000).optional().default(""),
  implementationOverview: z.string().trim().max(6000).optional().default(""),
  roleAndContribution: z.string().trim().max(4000).optional().default(""),
  timelineLabel: z.string().trim().max(120).optional().default(""),
  launchDate: z.string().trim().max(80).optional().default(""),
  status: z.string().trim().min(2).max(60).default("Completed"),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  officialPageUrl: z.string().trim().max(300).optional().default(""),
  liveUrl: z.string().trim().max(300).optional().default(""),
  coverImageUrl: z.string().trim().max(300).optional().default(""),
  technologies: z.array(z.string().trim().min(1).max(80)).max(30),
  sortOrder: z.number().int().min(0).max(9999).default(0),
  categoryId: z.string().trim().min(1),
  galleryImages: z
    .array(
      z.object({
        imageUrl: z.string().trim().min(1).max(300),
        caption: z.string().trim().max(240).optional().default(""),
        altText: z.string().trim().max(240).optional().default(""),
      })
    )
    .optional()
    .default([]),
});

export const experienceSchema = z.object({
  company: z.string().trim().min(2).max(160),
  role: z.string().trim().min(2).max(160),
  location: z.string().trim().max(120).optional().default(""),
  durationLabel: z.string().trim().min(2).max(100),
  isCurrent: z.boolean().default(false),
  description: z.string().trim().min(5).max(4000),
  responsibilities: z.array(z.string().trim().min(1).max(300)).max(25),
  technologies: z.array(z.string().trim().min(1).max(80)).max(30),
  isPublished: z.boolean().default(true),
  sortOrder: z.number().int().min(0).max(9999).default(0),
});

export const educationSchema = z.object({
  degree: z.string().trim().min(2).max(160),
  institution: z.string().trim().min(2).max(180),
  location: z.string().trim().max(120).optional().default(""),
  yearLabel: z.string().trim().min(2).max(60),
  recognition: z.string().trim().max(240).optional().default(""),
  highlights: z.string().trim().max(2000).optional().default(""),
  isPublished: z.boolean().default(true),
  sortOrder: z.number().int().min(0).max(9999).default(0),
});

export const certificateSchema = z.object({
  title: z.string().trim().min(2).max(200),
  issuer: z.string().trim().min(2).max(160),
  issueDate: z.string().trim().min(2).max(80),
  description: z.string().trim().min(5).max(3000),
  imageUrl: z.string().trim().max(300).optional().default(""),
  fileUrl: z.string().trim().max(300).optional().default(""),
  isPlaceholder: z.boolean().default(true),
  isPublished: z.boolean().default(true),
  sortOrder: z.number().int().min(0).max(9999).default(0),
});

export const seoSchema = z.object({
  pageKey: z.string().trim().min(1).max(100),
  pageTitle: z.string().trim().min(2).max(160),
  metaDescription: z.string().trim().min(10).max(400),
  keywords: z.string().trim().max(400).optional().default(""),
  canonicalUrl: z.string().trim().max(300).optional().default(""),
  ogTitle: z.string().trim().max(160).optional().default(""),
  ogDescription: z.string().trim().max(400).optional().default(""),
  ogImageUrl: z.string().trim().max(300).optional().default(""),
  noIndex: z.boolean().default(false),
});
