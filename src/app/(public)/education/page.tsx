import { Award, GraduationCap, MapPin } from "lucide-react";
import { getEducationData } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("education", {
    title: "Education & Academic Recognition | Balwant Kaur Sundarani",
    description:
      "Academic qualifications including MSc Computer Application (Third Rank Sem 1) and BSc Computer Science & Technology from VNSGU.",
    path: "/education",
  });
}

export default async function EducationPage() {
  const educationList = await getEducationData();
  const recognitions = educationList.filter((e) => e.recognition);

  return (
    <div className="bg-white">
      <section className="bg-[#F4F7FA] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB] mb-4">
            Academic Background
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0B1F3A] mb-4">
            Education &amp; Academic Recognition
          </h1>
          <p className="text-lg text-[#64748B] leading-relaxed">
            Formal academic foundation in Computer Applications and Computer Science &amp; Technology.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {recognitions.length > 0 && (
            <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-white border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Academic Recognition
                </span>
                {recognitions.map((r) => (
                  <div key={r.id}>
                    <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                      {r.recognition}
                    </h2>
                    <p className="text-sm text-[#64748B]">
                      {r.degree} — {r.institution} ({r.yearLabel})
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {educationList.map((edu) => (
              <article
                key={edu.id}
                className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 shadow-card space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-bold">
                    <GraduationCap className="w-4 h-4" />
                    {edu.yearLabel}
                  </span>
                  {edu.location && (
                    <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                      <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                      {edu.location}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                  {edu.degree}
                </h3>
                <p className="text-sm font-semibold text-[#2563EB]">
                  {edu.institution}
                </p>
                {edu.highlights && (
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {edu.highlights}
                  </p>
                )}
                {edu.recognition && (
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F7FA] border border-[#E2E8F0] text-xs font-semibold text-[#0B1F3A]">
                      <Award className="w-3.5 h-3.5 text-[#2563EB]" />
                      {edu.recognition}
                    </span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
