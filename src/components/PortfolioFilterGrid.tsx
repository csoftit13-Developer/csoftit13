"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Star } from "lucide-react";
import { sanitizeSafeUrl } from "@/lib/url";

export interface PortfolioProjectDTO {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  status: string;
  isFeatured: boolean;
  officialPageUrl: string;
  liveUrl: string;
  coverImageUrl: string;
  technologies: string[];
  category: { id: string; name: string; slug: string };
}

export function PortfolioFilterGrid({
  categories,
  projects,
}: {
  categories: { id: string; name: string; slug: string }[];
  projects: PortfolioProjectDTO[];
}) {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");

  const filtered =
    selectedSlug === "all"
      ? projects
      : projects.filter((p) => p.category.slug === selectedSlug);

  return (
    <div className="space-y-8">
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter projects by category"
      >
        <button
          type="button"
          onClick={() => setSelectedSlug("all")}
          className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
            selectedSlug === "all"
              ? "bg-[#2563EB] text-white border-[#2563EB]"
              : "bg-white text-[#0B1F3A] border-[#E2E8F0] hover:border-[#2563EB]/50"
          }`}
        >
          All Projects ({projects.length})
        </button>
        {categories.map((cat) => {
          const count = projects.filter((p) => p.category.slug === cat.slug).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedSlug(cat.slug)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                selectedSlug === cat.slug
                  ? "bg-[#2563EB] text-white border-[#2563EB]"
                  : "bg-white text-[#0B1F3A] border-[#E2E8F0] hover:border-[#2563EB]/50"
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-2xl p-10 text-center text-[#64748B]">
          No published projects in this category yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-card hover:shadow-cardHover transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#F4F7FA] border-b border-[#E2E8F0] overflow-hidden">
                  <img
                    src={
                      project.coverImageUrl ||
                      "/assets/illustrations/software-development.svg"
                    }
                    alt={project.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {project.isFeatured && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 border border-[#BFDBFE] text-[#2563EB] text-xs font-bold shadow-sm">
                      <Star className="w-3.5 h-3.5 fill-[#2563EB]" />
                      Featured
                    </span>
                  )}
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold">
                      {project.category.name}
                    </span>
                    <span className="text-xs font-medium text-[#64748B]">
                      {project.status}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                    {project.title}
                  </h2>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {project.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md bg-[#F4F7FA] border border-[#E2E8F0] text-[11px] font-semibold text-[#0B1F3A]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between gap-2">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {project.liveUrl && (
                  <a
                    href={sanitizeSafeUrl(project.liveUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F3A] hover:text-[#2563EB]"
                  >
                    <span>Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
