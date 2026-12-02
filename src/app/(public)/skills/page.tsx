import { DynamicIcon } from "@/components/DynamicIcon";
import { getSkillsData } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("skills", {
    title: "Technical Skills & Stack | CSoft IT Solutions",
    description:
      "Programming languages, .NET & PHP frameworks, REST APIs, relational databases, reporting & ERP, AI & automation, and IT systems management.",
    path: "/skills",
  });
}

export default async function SkillsPage() {
  const categories = await getSkillsData();

  return (
    <div className="bg-white">
      <section className="bg-[#F4F7FA] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB] mb-4">
            Technical Stack
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0B1F3A] mb-4">
            Skills &amp; Technical Capabilities
          </h1>
          <p className="text-lg text-[#64748B] leading-relaxed">
            A structured overview of languages, frameworks, APIs, databases, ERP reporting tools, AI workflows, and IT operations capabilities applied across real-world projects.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-7">
          {categories.map((cat) => (
            <section
              key={cat.id}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-7 shadow-card space-y-5"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center shrink-0">
                  <DynamicIcon name={cat.iconName} className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                    {cat.name}
                  </h2>
                  {cat.description && (
                    <p className="text-sm text-[#64748B] mt-1">{cat.description}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {cat.skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0] text-sm font-semibold text-[#0B1F3A]"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
