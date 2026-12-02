import Link from "next/link";
import { ArrowRight, CheckCircle2, Briefcase, Cpu } from "lucide-react";
import { getAboutData } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("about", {
    title: "About Balwant Kaur Sundarani | CSoft IT Solutions",
    description:
      "Profile, technical journey, and software engineering background of Balwant Kaur Sundarani.",
    path: "/about",
  });
}

export default async function AboutPage() {
  const { about, experiences, projects, skillCategories } = await getAboutData();
  const highlights = Array.isArray(about?.highlights)
    ? (about.highlights as string[])
    : [];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#F4F7FA] border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB]">
              About CSoft IT Solutions
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0B1F3A]">
              {about?.title || "About Balwant Kaur Sundarani"}
            </h1>
            <p className="text-base sm:text-lg font-semibold text-[#2563EB]">
              {about?.subtitle ||
                "System Analyst cum Developer | Senior Software Developer | Web & Digital Solutions Developer"}
            </p>
            <p className="text-[#64748B] text-base leading-relaxed">
              {about?.summary}
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="bg-white border border-[#E2E8F0] rounded-3xl p-4 shadow-card max-w-xs w-full">
              <img
                src={about?.profileImageUrl || "/assets/logos/logo-social-square.svg"}
                alt="CSoft IT Solutions Brand Identity"
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Biography & Highlights */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                Professional Introduction
              </h2>
              <p className="text-[#64748B] leading-relaxed whitespace-pre-line">
                {about?.biography}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                Technical Journey
              </h2>
              <p className="text-[#64748B] leading-relaxed">
                {about?.technicalJourney}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-2xl p-6 space-y-2.5">
                <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                  Software Development Philosophy
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  {about?.developmentPhilosophy}
                </p>
              </div>
              <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-6 space-y-2.5">
                <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                  Problem-Solving Approach
                </h3>
                <p className="text-sm text-[#0B1F3A]/80 leading-relaxed">
                  {about?.problemSolvingApproach}
                </p>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Current Role & Highlights */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Briefcase className="w-4 h-4" />
                <span>Current Role</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                {about?.currentRoleTitle || "System Analyst cum Developer — ITeS"}
              </h3>
              <p className="text-sm font-semibold text-[#2563EB]">
                {about?.currentRoleOrg || "GSFC University"}
              </p>
              <p className="text-sm text-[#64748B] leading-relaxed">
                {about?.currentRoleSummary}
              </p>
            </div>

            <div className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                Key Experience Highlights
              </h3>
              <ul className="space-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#0B1F3A]">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                <Cpu className="w-4 h-4 text-[#2563EB]" />
                <span>Core Technology Domains</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {skillCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href="/skills"
                    className="px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-xs font-semibold text-[#2563EB] hover:bg-[#DBEAFE] transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Projects Quick Links */}
      <section className="py-16 bg-[#F4F7FA] border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
              Career Progression ({experiences.length} Roles)
            </h2>
            <div className="space-y-3">
              {experiences.slice(0, 4).map((e) => (
                <div key={e.id} className="flex items-center justify-between gap-4 text-sm border-b border-[#E2E8F0] pb-2.5 last:border-0">
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">{e.role}</p>
                    <p className="text-xs text-[#64748B]">{e.company}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#2563EB] shrink-0">
                    {e.durationLabel}
                  </span>
                </div>
              ))}
            </div>
            <Link
              href="/experience"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
            >
              <span>Explore Full Career Timeline</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
              Selected Digital Projects
            </h2>
            <div className="space-y-3">
              {projects.map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.slug}`}
                  className="flex items-center justify-between gap-4 text-sm border-b border-[#E2E8F0] pb-2.5 last:border-0 hover:text-[#2563EB]"
                >
                  <div>
                    <p className="font-semibold">{p.title}</p>
                    <p className="text-xs text-[#64748B]">{p.category.name}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#2563EB] shrink-0" />
                </Link>
              ))}
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-all"
            >
              <span>Discuss a Project or Collaboration</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
