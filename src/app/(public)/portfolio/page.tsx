import { PortfolioFilterGrid } from "@/components/PortfolioFilterGrid";
import { getPortfolioData } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("portfolio", {
    title: "Portfolio & Projects | CSoft IT Solutions",
    description:
      "Selected projects including LearningPlex GSFC University LMS, Shabd Power, and Document Management System.",
    path: "/portfolio",
  });
}

export default async function PortfolioPage() {
  const { categories, projects } = await getPortfolioData();
  const projectDTOs = projects.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    shortDescription: p.shortDescription,
    status: p.status,
    isFeatured: p.isFeatured,
    officialPageUrl: p.officialPageUrl,
    liveUrl: p.liveUrl,
    coverImageUrl: p.coverImageUrl,
    technologies: Array.isArray(p.technologies) ? (p.technologies as string[]) : [],
    category: p.category,
  }));

  return (
    <div className="bg-white">
      <section className="bg-[#F4F7FA] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB] mb-4">
            Portfolio
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0B1F3A] mb-4">
            Projects &amp; Digital Implementations
          </h1>
          <p className="text-lg text-[#64748B] leading-relaxed">
            Explore selected LMS, web development, publishing, and workflow management projects managed dynamically through CSoft IT Solutions CMS.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PortfolioFilterGrid categories={categories} projects={projectDTOs} />
        </div>
      </section>
    </div>
  );
}
