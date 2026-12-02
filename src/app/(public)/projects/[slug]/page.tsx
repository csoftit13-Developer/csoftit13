import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  ExternalLink,
  GraduationCap,
  Layers,
  UserCheck,
} from "lucide-react";
import {
  getCertificatesData,
  getPortfolioData,
  getProjectBySlug,
} from "@/lib/cms";
import { sanitizeSafeUrl } from "@/lib/url";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | CSoft IT Solutions`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, portfolio, certificates] = await Promise.all([
    getProjectBySlug(slug),
    getPortfolioData(),
    getCertificatesData(),
  ]);
  if (!project) notFound();

  const techs = Array.isArray(project.technologies)
    ? (project.technologies as string[])
    : [];
  const related = portfolio.projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  const isLearningPlex = project.slug === "learningplex";

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.shortDescription,
    applicationCategory: project.category.name,
    url: project.liveUrl || project.officialPageUrl || undefined,
    creator: {
      "@type": "Person",
      name: "Balwant Kaur Sundarani",
    },
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />

      {/* Project Hero */}
      <section className="bg-[#F4F7FA] border-b border-[#E2E8F0] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB]">
                  {project.category.name}
                </span>
                <span className="px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-xs font-semibold text-[#0B1F3A]">
                  Status: {project.status}
                </span>
                {project.launchDate && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-xs font-semibold text-[#64748B]">
                    <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                    {project.launchDate}
                  </span>
                )}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1F3A] leading-tight">
                {project.title}
              </h1>

              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
                {project.shortDescription}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                {project.officialPageUrl && (
                  <a
                    href={sanitizeSafeUrl(project.officialPageUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm transition-colors"
                  >
                    <span>Visit Official Project Page</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={sanitizeSafeUrl(project.liveUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563EB] text-[#0B1F3A] text-sm font-semibold transition-colors"
                  >
                    <span>{isLearningPlex ? "Visit LearningPlex LMS" : "Visit Live Website"}</span>
                    <ExternalLink className="w-4 h-4 text-[#2563EB]" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-3 shadow-card">
                <img
                  src={
                    project.coverImageUrl ||
                    "/assets/illustrations/software-development.svg"
                  }
                  alt={project.title}
                  className="w-full h-auto rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                Project Overview
              </h2>
              <p className="text-[#64748B] leading-relaxed whitespace-pre-line">
                {project.overview || project.fullDescription}
              </p>
            </div>

            {project.purpose && (
              <div className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-2xl p-6 space-y-2.5">
                <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                  Purpose &amp; Objectives
                </h2>
                <p className="text-[#64748B] leading-relaxed">{project.purpose}</p>
              </div>
            )}

            {project.academicContext && (
              <div className="space-y-2.5">
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A] flex items-center gap-2">
                  <GraduationCap className="w-6 h-6 text-[#2563EB]" />
                  <span>Academic Digital Learning Context</span>
                </h2>
                <p className="text-[#64748B] leading-relaxed">
                  {project.academicContext}
                </p>
              </div>
            )}

            {project.implementationOverview && (
              <div className="space-y-2.5">
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A] flex items-center gap-2">
                  <Layers className="w-6 h-6 text-[#2563EB]" />
                  <span>Implementation Overview</span>
                </h2>
                <p className="text-[#64748B] leading-relaxed">
                  {project.implementationOverview}
                </p>
              </div>
            )}

            {project.roleAndContribution && (
              <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-6 space-y-2.5">
                <h2 className="font-display text-xl font-bold text-[#0B1F3A] flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-[#2563EB]" />
                  <span>Role &amp; Contribution</span>
                </h2>
                <p className="text-[#0B1F3A]/85 leading-relaxed">
                  {project.roleAndContribution}
                </p>
              </div>
            )}

            {/* Screenshots Gallery */}
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                Project Visuals &amp; Screenshots Gallery
              </h2>
              {project.images.length > 0 ? (
                <div className="grid grid-cols-1 gap-6">
                  {project.images.map((img) => (
                    <figure
                      key={img.id}
                      className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-2xl overflow-hidden p-4 space-y-3"
                    >
                      <img
                        src={img.imageUrl}
                        alt={img.altText || project.title}
                        className="w-full h-auto rounded-xl border border-[#E2E8F0] bg-white"
                      />
                      {img.caption && (
                        <figcaption className="text-xs text-[#64748B] text-center">
                          {img.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="bg-[#F4F7FA] border border-dashed border-[#CBD5E1] rounded-2xl p-6 text-center text-sm text-[#64748B]">
                  Illustrative placeholder shown above. Authentic project screenshots can be uploaded directly via the Master Admin CMS.
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4">
              <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                Project Snapshot
              </h3>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Category
                  </dt>
                  <dd className="font-semibold text-[#0B1F3A] mt-0.5">
                    {project.category.name}
                  </dd>
                </div>
                {project.timelineLabel && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      Timeline / Launch
                    </dt>
                    <dd className="font-semibold text-[#0B1F3A] mt-0.5">
                      {project.timelineLabel}
                    </dd>
                  </div>
                )}
                {isLearningPlex && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      Role
                    </dt>
                    <dd className="font-semibold text-[#0B1F3A] mt-0.5">
                      System Analyst cum Developer — ITeS, GSFC University
                    </dd>
                  </div>
                )}
              </dl>

              <div className="pt-3 border-t border-[#E2E8F0] space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {techs.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-xs font-semibold text-[#2563EB]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {isLearningPlex && certificates.length > 0 && (
              <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#2563EB] font-bold text-sm">
                  <Award className="w-5 h-5" />
                  <span>Launch Recognition</span>
                </div>
                <p className="text-sm font-bold text-[#0B1F3A]">
                  {certificates[0].title}
                </p>
                <p className="text-xs text-[#64748B]">
                  {certificates[0].issuer} • {certificates[0].issueDate}
                </p>
                <Link
                  href="/recognition"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  <span>View Recognition Gallery</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}

            <div className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-2xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                Interested in Similar Solutions?
              </h3>
              <p className="text-sm text-[#64748B]">
                Get in touch to discuss LMS implementation, custom web systems, or workflow software.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold"
              >
                <span>Start a Discussion</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-14 bg-[#F4F7FA] border-t border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#0B1F3A] mb-6">
              Related Portfolio Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/projects/${r.slug}`}
                  className="bg-white border border-[#E2E8F0] hover:border-[#2563EB] rounded-2xl p-6 shadow-card space-y-2 transition-all"
                >
                  <span className="text-xs font-semibold text-[#2563EB]">
                    {r.category.name}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                    {r.title}
                  </h3>
                  <p className="text-sm text-[#64748B]">{r.shortDescription}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
