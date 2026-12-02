import { Briefcase, CheckCircle2, MapPin } from "lucide-react";
import { getExperiencesData } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("experience", {
    title: "Professional Experience Timeline | Balwant Kaur Sundarani",
    description:
      "Career timeline across GSFC University, Team Tranquil Software Solutions, Hard n Soft Consultancy, Galaxy Technologies, and Veer Infotech.",
    path: "/experience",
  });
}

export default async function ExperiencePage() {
  const experiences = await getExperiencesData();

  return (
    <div className="bg-white">
      <section className="bg-[#F4F7FA] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB] mb-4">
            Career Timeline
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0B1F3A] mb-4">
            Professional Experience
          </h1>
          <p className="text-lg text-[#64748B] leading-relaxed">
            Over 6 years of progressive experience across software engineering, .NET and PHP development, mobile applications, technical training, database management, and institutional systems analysis.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative space-y-8 before:absolute before:inset-y-0 before:left-5 sm:before:left-6 before:w-0.5 before:bg-[#E2E8F0]">
            {experiences.map((exp) => {
              const responsibilities = Array.isArray(exp.responsibilities)
                ? (exp.responsibilities as string[])
                : [];
              const techs = Array.isArray(exp.technologies)
                ? (exp.technologies as string[])
                : [];

              return (
                <article key={exp.id} className="relative pl-14 sm:pl-16">
                  <div
                    className={`absolute left-2 sm:left-3 top-6 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      exp.isCurrent
                        ? "bg-[#2563EB] border-[#BFDBFE] text-white"
                        : "bg-white border-[#2563EB] text-[#2563EB]"
                    }`}
                  >
                    <Briefcase className="w-3 h-3" />
                  </div>

                  <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-card space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          exp.isCurrent
                            ? "bg-[#2563EB] text-white"
                            : "bg-[#EFF6FF] text-[#2563EB]"
                        }`}
                      >
                        {exp.durationLabel}
                      </span>
                      {exp.location && (
                        <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                          <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                          {exp.location}
                        </span>
                      )}
                    </div>

                    <div>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                        {exp.role}
                      </h2>
                      <p className="text-base font-semibold text-[#2563EB] mt-0.5">
                        {exp.company}
                      </p>
                    </div>

                    <p className="text-sm text-[#64748B] leading-relaxed">
                      {exp.description}
                    </p>

                    {responsibilities.length > 0 && (
                      <ul className="space-y-2 pt-1">
                        {responsibilities.map((r) => (
                          <li
                            key={r}
                            className="flex items-start gap-2.5 text-sm text-[#0B1F3A]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {techs.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {techs.map((t) => (
                          <span
                            key={t}
                            className="px-3 py-1 rounded-lg bg-[#F4F7FA] border border-[#E2E8F0] text-xs font-semibold text-[#0B1F3A]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
