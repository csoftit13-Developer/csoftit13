import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Linkedin,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { DynamicIcon } from "@/components/DynamicIcon";
import { getHomepageData } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { sanitizeSafeUrl } from "@/lib/url";

export const revalidate = 300;

export async function generateMetadata() {
  return buildPageMetadata("home", {
    title: "CSoft IT Solutions | Turning Ideas into Digital Solutions",
    description:
      "CSoft IT Solutions â€” Personal technology brand of Balwant Kaur Sundarani specializing in web applications, software engineering, database solutions, AI integration, and LMS platforms.",
    path: "/",
  });
}

interface SectionConfigItem {
  key: string;
  label: string;
  visible: boolean;
  order: number;
}

export default async function HomePage() {
  const data = await getHomepageData();
  const hp = data.homepage;
  const settings = data.settings;

  const defaultSections: SectionConfigItem[] = [
    { key: "hero", label: "Hero", visible: true, order: 1 },
    { key: "intro", label: "Intro", visible: true, order: 2 },
    { key: "services", label: "Services", visible: true, order: 3 },
    { key: "featured", label: "Featured Project", visible: true, order: 4 },
    { key: "portfolio", label: "Portfolio", visible: true, order: 5 },
    { key: "techStack", label: "Tech Stack", visible: true, order: 6 },
    { key: "experience", label: "Experience", visible: true, order: 7 },
    { key: "skills", label: "Skills", visible: true, order: 8 },
    { key: "recognition", label: "Recognition", visible: true, order: 9 },
    { key: "websiteMgmt", label: "Website Management", visible: true, order: 10 },
    { key: "contactCta", label: "Contact CTA", visible: true, order: 11 },
  ];

  const sectionConfig: SectionConfigItem[] = Array.isArray(hp?.sectionConfig)
    ? (hp.sectionConfig as unknown as SectionConfigItem[]).slice().sort((a, b) => a.order - b.order)
    : defaultSections;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Balwant Kaur Sundarani",
    jobTitle: "System Analyst cum Developer & Senior Software Developer",
    email: settings?.contactEmail || "balwantkaur.sundarani@gsfcuniversity.ac.in",
    url: siteUrl,
    sameAs: [settings?.linkedinUrl || "https://www.linkedin.com/in/balwantkaursundarani/"],
    brand: {
      "@type": "Brand",
      name: settings?.brandName || "CSoft IT Solutions",
      slogan: settings?.taglinePrimary || "Turning Ideas into Digital Solutions.",
    },
  };

  const renderSection = (key: string) => {
    switch (key) {
      case "hero":
        return (
          <section
            key="hero"
            className="relative overflow-hidden bg-gradient-to-b from-white via-[#F4F7FA]/60 to-white border-b border-[#E2E8F0]"
          >
            <div className="absolute inset-0 bg-grid-light opacity-50 pointer-events-none" />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-6 space-y-6 animate-fade-up">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold tracking-wide text-[#2563EB]">
                    <span className="w-2 h-2 rounded-full bg-[#00D4FF]" />
                    <span>{settings?.brandName || "CSoft IT Solutions"} â€¢ {settings?.taglineSecondary || "Design. Develop. Manage. Grow."}</span>
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[#0B1F3A] leading-[1.12]">
                    {hp?.heroHeadline || "Turning Ideas into Digital Solutions."}
                  </h1>

                  <p className="text-lg sm:text-xl font-medium text-[#0B1F3A]/90 leading-relaxed">
                    {hp?.heroSubheadline ||
                      "I'm Balwant Kaur Sundarani â€” a software developer and technology professional specializing in web applications, software systems, database solutions, AI integration and digital transformation."}
                  </p>

                  <p className="text-base text-[#64748B] leading-relaxed">
                    {hp?.heroSupportingText ||
                      "Building scalable, practical and user-focused digital solutions that help organizations simplify processes, improve efficiency and grow through technology."}
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <Link
                      href={sanitizeSafeUrl(hp?.heroPrimaryCtaUrl, "/portfolio")}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm shadow-sm transition-all"
                    >
                      <span>{hp?.heroPrimaryCtaLabel || "Explore My Work"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <Link
                      href={sanitizeSafeUrl(hp?.heroSecondaryCtaUrl, "/contact")}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#EFF6FF] text-[#0B1F3A] border border-[#E2E8F0] hover:border-[#2563EB]/40 font-semibold text-sm transition-all"
                    >
                      <Mail className="w-4 h-4 text-[#2563EB]" />
                      <span>{hp?.heroSecondaryCtaLabel || "Get in Touch"}</span>
                    </Link>

                    <a
                      href={sanitizeSafeUrl(
                        hp?.heroTertiaryCtaUrl,
                        "https://www.linkedin.com/in/balwantkaursundarani/"
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#F4F7FA] hover:bg-[#EFF6FF] text-[#0B1F3A] border border-[#E2E8F0] font-semibold text-sm transition-all"
                    >
                      <Linkedin className="w-4 h-4 text-[#2563EB]" />
                      <span>{hp?.heroTertiaryCtaLabel || "View LinkedIn"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#64748B]" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="bg-white rounded-3xl border border-[#E2E8F0] p-3 shadow-card">
                    <img
                      src={hp?.heroImageUrl || "/assets/illustrations/hero-digital-architecture.svg"}
                      alt="CSoft IT Solutions Digital Systems & Software Architecture"
                      className="w-full h-auto rounded-2xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case "intro":
        return (
          <section key="intro" className="py-16 bg-white border-b border-[#E2E8F0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F4F7FA] border border-[#E2E8F0] rounded-3xl p-8 sm:p-12">
                <div className="lg:col-span-8 space-y-4">
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                    Professional Profile
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                    {hp?.introTitle || "Engineering Reliable Software & Practical Digital Systems"}
                  </h2>
                  <p className="text-[#64748B] leading-relaxed text-base">
                    {hp?.introBody}
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
                  <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      Current Role
                    </p>
                    <p className="text-sm font-bold text-[#0B1F3A] mt-1">
                      System Analyst cum Developer â€” ITeS
                    </p>
                    <p className="text-xs text-[#2563EB] font-medium mt-0.5">
                      GSFC University
                    </p>
                  </div>
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563EB] text-sm font-semibold text-[#0B1F3A] hover:text-[#2563EB] transition-colors"
                  >
                    <span>Read Full Profile</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );

      case "services":
        return (
          <section key="services" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                    What We Deliver
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
                    {hp?.servicesSectionTitle || "Digital Solutions & Engineering Services"}
                  </h2>
                  <p className="text-[#64748B]">
                    {hp?.servicesSectionSubtitle}
                  </p>
                </div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline shrink-0"
                >
                  <span>Explore All {data.services.length} Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.services.slice(0, 6).map((svc) => (
                  <div
                    key={svc.id}
                    className="group bg-white border border-[#E2E8F0] hover:border-[#2563EB]/40 rounded-2xl p-6 shadow-card hover:shadow-cardHover transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[#2563EB]">
                        <DynamicIcon name={svc.iconName} className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#0B1F3A] group-hover:text-[#2563EB] transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-sm text-[#64748B] leading-relaxed">
                        {svc.shortDescription}
                      </p>
                    </div>
                    <div className="pt-5 mt-5 border-t border-[#E2E8F0] flex items-center justify-between">
                      <Link
                        href={`/services/${svc.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                      >
                        <span>Service Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case "featured": {
        const fp = data.featuredProject;
        if (!fp) return null;
        return (
          <section key="featured" className="py-20 bg-[#EFF6FF] border-y border-[#DBEAFE]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-white border border-[#E2E8F0] rounded-3xl p-8 sm:p-10 lg:p-12 shadow-card">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-6 space-y-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB]">
                      <GraduationCap className="w-4 h-4" />
                      <span>Featured Institutional Project â€¢ {fp.launchDate || "September 3, 2026"}</span>
                    </div>
                    <h2 className="font-display text-3xl font-bold text-[#0B1F3A]">
                      {fp.title}
                    </h2>
                    <p className="text-[#64748B] leading-relaxed">
                      {fp.shortDescription}
                    </p>
                    {fp.roleAndContribution && (
                      <div className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-xl p-4 text-sm text-[#0B1F3A]">
                        <span className="font-bold text-[#2563EB]">Role &amp; Contribution: </span>
                        {fp.roleAndContribution}
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {(Array.isArray(fp.technologies) ? (fp.technologies as string[]) : []).map(
                        (tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-lg bg-[#F4F7FA] border border-[#E2E8F0] text-xs font-semibold text-[#0B1F3A]"
                          >
                            {tech}
                          </span>
                        )
                      )}
                    </div>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <Link
                        href={`/projects/${fp.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
                      >
                        <span>Read Case Study</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      {fp.officialPageUrl && (
                        <a
                          href={sanitizeSafeUrl(fp.officialPageUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563EB] text-sm font-semibold text-[#0B1F3A] transition-colors"
                        >
                          <span>Visit Official Project Page</span>
                          <ExternalLink className="w-4 h-4 text-[#2563EB]" />
                        </a>
                      )}
                      {fp.liveUrl && (
                        <a
                          href={sanitizeSafeUrl(fp.liveUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-sm font-semibold text-[#2563EB] hover:bg-[#DBEAFE] transition-colors"
                        >
                          <span>Visit LearningPlex LMS</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="lg:col-span-6">
                    <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#F4F7FA]">
                      <img
                        src={fp.coverImageUrl || "/assets/projects/learningplex-showcase.svg"}
                        alt={fp.title}
                        className="w-full h-auto object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      }

      case "portfolio":
        return (
          <section key="portfolio" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                    Selected Work
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
                    {hp?.portfolioSectionTitle || "Selected Portfolio Projects"}
                  </h2>
                  <p className="text-[#64748B]">
                    {hp?.portfolioSectionSubtitle}
                  </p>
                </div>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline shrink-0"
                >
                  <span>View Full Portfolio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {data.projects.slice(0, 6).map((project) => (
                  <article
                    key={project.id}
                    className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-card hover:shadow-cardHover transition-all flex flex-col"
                  >
                    <div className="aspect-[16/10] bg-[#F4F7FA] border-b border-[#E2E8F0] overflow-hidden">
                      <img
                        src={project.coverImageUrl || "/assets/illustrations/software-development.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-md bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold">
                            {project.category.name}
                          </span>
                          <span className="text-xs font-medium text-[#64748B]">
                            {project.status}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                          {project.title}
                        </h3>
                        <p className="text-sm text-[#64748B] leading-relaxed">
                          {project.shortDescription}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                        >
                          <span>Project Details</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );

      case "techStack":
        return (
          <section key="techStack" className="py-16 bg-[#F4F7FA] border-y border-[#E2E8F0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                  Core Stack
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  Technologies &amp; Platforms
                </h2>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  "C#",
                  "ASP.NET Core MVC",
                  "ASP.NET MVC",
                  "PHP",
                  "JavaScript",
                  "Next.js / React",
                  "Flutter & Dart",
                  "Xamarin",
                  "SQL Server",
                  "MySQL",
                  "Oracle",
                  "PostgreSQL",
                  "REST APIs",
                  "Moodle LMS",
                  "OpenAI API",
                  "SAP Business One ERP",
                  "Crystal Reports",
                ].map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] text-sm font-semibold text-[#0B1F3A] shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </section>
        );

      case "experience":
        return (
          <section key="experience" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                    Career Journey
                  </span>
                  <h2 className="font-display text-3xl font-bold text-[#0B1F3A]">
                    {hp?.experienceSectionTitle || "Professional Experience"}
                  </h2>
                </div>
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  <span>View Full Timeline</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.experiences.slice(0, 3).map((exp) => (
                  <div
                    key={exp.id}
                    className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] bg-[#EFF6FF] px-2.5 py-1 rounded-md">
                        <Briefcase className="w-3.5 h-3.5" />
                        {exp.durationLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-[#2563EB]">{exp.company}</p>
                    <p className="text-sm text-[#64748B] leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case "skills":
        return (
          <section key="skills" className="py-20 bg-[#F4F7FA] border-y border-[#E2E8F0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                    Capabilities
                  </span>
                  <h2 className="font-display text-3xl font-bold text-[#0B1F3A]">
                    {hp?.skillsSectionTitle || "Technical Expertise & Stack"}
                  </h2>
                </div>
                <Link
                  href="/skills"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  <span>View All Skill Categories</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.skillCategories.slice(0, 6).map((cat) => (
                  <div
                    key={cat.id}
                    className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                        <DynamicIcon name={cat.iconName} className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-base font-bold text-[#0B1F3A]">
                        {cat.name}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((sk) => (
                        <span
                          key={sk.id}
                          className="px-2.5 py-1 rounded-lg bg-[#F4F7FA] border border-[#E2E8F0] text-xs font-medium text-[#0B1F3A]"
                        >
                          {sk.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case "recognition":
        return (
          <section key="recognition" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                    Awards &amp; Academic Honors
                  </span>
                  <h2 className="font-display text-3xl font-bold text-[#0B1F3A]">
                    {hp?.recognitionSectionTitle || "Recognition & Academic Credentials"}
                  </h2>
                </div>
                <Link
                  href="/recognition"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  <span>View Recognition Gallery</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {data.certificates.slice(0, 2).map((cert) => (
                  <div
                    key={cert.id}
                    className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-2xl p-6 flex flex-col sm:flex-row gap-5 items-start"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center shrink-0">
                      <Award className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <span className="inline-block text-xs font-semibold text-[#2563EB]">
                        {cert.issuer} â€¢ {cert.issueDate}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-[#64748B] leading-relaxed">
                        {cert.description}
                      </p>
                      <Link
                        href="/recognition"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline pt-1"
                      >
                        <span>View Certificate Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                ))}
                {data.education
                  .filter((e) => e.recognition)
                  .slice(0, 1)
                  .map((edu) => (
                    <div
                      key={edu.id}
                      className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-2xl p-6 flex flex-col sm:flex-row gap-5 items-start"
                    >
                      <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center shrink-0">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <div className="space-y-2">
                        <span className="inline-block text-xs font-semibold text-[#2563EB]">
                          Academic Recognition â€¢ {edu.yearLabel}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                          {edu.recognition}
                        </h3>
                        <p className="text-sm text-[#64748B]">
                          {edu.degree} â€” {edu.institution}
                        </p>
                        <Link
                          href="/education"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline pt-1"
                        >
                          <span>View Education</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </section>
        );

      case "websiteMgmt":
        return (
          <section key="websiteMgmt" className="py-16 bg-[#EFF6FF] border-y border-[#DBEAFE]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-white border border-[#E2E8F0] rounded-3xl p-8 sm:p-12 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Website Management Services</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                    {hp?.websiteMgmtTitle || "Dedicated Website Management & Technical Support"}
                  </h2>
                  <p className="text-[#64748B] leading-relaxed">
                    {hp?.websiteMgmtSubtitle}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm text-[#0B1F3A]">
                    {[
                      "Content updates & CMS administration",
                      "Security updates & database backups",
                      "Performance & SEO technical support",
                      "Hosting & deployment coordination",
                    ].map((pt) => (
                      <div key={pt} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-4 flex lg:justify-end">
                  <Link
                    href="/website-management"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm transition-all"
                  >
                    <span>Explore Website Management</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );

      case "contactCta":
        return (
          <section key="contactCta" className="py-20 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-3xl p-8 sm:p-14 space-y-6">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB]">
                  {settings?.taglineSecondary || "Design. Develop. Manage. Grow."}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
                  {hp?.contactCtaTitle || "Ready to Build or Improve Your Digital Platform?"}
                </h2>
                <p className="text-[#64748B] max-w-2xl mx-auto">
                  {hp?.contactCtaSubtitle}
                </p>
                <div className="flex flex-wrap justify-center gap-4 pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm transition-all"
                  >
                    <span>{hp?.contactCtaButtonLabel || "Start a Conversation"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={`mailto:${settings?.contactEmail || "balwantkaur.sundarani@gsfcuniversity.ac.in"}`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563EB] text-sm font-semibold text-[#0B1F3A] transition-all"
                  >
                    <Mail className="w-4 h-4 text-[#2563EB]" />
                    <span>Email Directly</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {sectionConfig.filter((s) => s.visible).map((s) => renderSection(s.key))}

      {/* Real Owner-Supplied Testimonials ONLY (hidden when none are published) */}
      {data.testimonials.length > 0 && (
        <section className="py-16 bg-[#F4F7FA] border-t border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold text-[#0B1F3A] mb-8">
              Client &amp; Stakeholder Feedback
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4"
                >
                  <p className="text-sm text-[#0B1F3A] leading-relaxed">â€œ{t.quote}â€</p>
                  <footer className="text-xs text-[#64748B]">
                    <span className="font-bold text-[#0B1F3A]">{t.authorName}</span>
                    {t.authorRole ? ` â€” ${t.authorRole}` : ""}
                    {t.organization ? `, ${t.organization}` : ""}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
