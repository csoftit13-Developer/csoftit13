"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import {
  AdminPageHeader,
  AdminStatusBanner,
  inputCls,
} from "@/components/admin/AdminUiPrimitives";

interface ProjectDTO {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
  category: { name: string };
}

export default function AdminFeaturedProjectsPage() {
  const [projects, setProjects] = useState<ProjectDTO[]>([]);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function load() {
    const res = await adminFetch<{ data: ProjectDTO[] }>("/api/admin/cms/projects");
    setProjects(res.data);
  }

  useEffect(() => {
    load().catch((err) => setStatus({ type: "error", text: err.message }));
  }, []);

  async function updateProject(id: string, patch: Partial<ProjectDTO>) {
    try {
      await adminFetch(`/api/admin/cms/projects/${id}`, {
        method: "PATCH",
        body: JSON.stringify(patch),
      });
      setStatus({ type: "success", text: "Featured presentation updated." });
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Error" });
    }
  }

  return (
    <div>
      <AdminPageHeader
        title="Featured Projects"
        description="Control which projects appear in the homepage featured showcase and adjust display order."
      />
      <AdminStatusBanner status={status} />

      <div className="space-y-4">
        {projects.map((p) => (
          <div
            key={p.id}
            className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold">
                  {p.category?.name}
                </span>
                {p.isFeatured && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB]">
                    <Star className="w-3.5 h-3.5 fill-[#2563EB]" /> Featured
                  </span>
                )}
              </div>
              <h2 className="font-display text-lg font-bold text-[#0B1F3A]">{p.title}</h2>
              <p className="text-sm text-[#64748B]">{p.shortDescription}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="w-24">
                <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                  Order
                </label>
                <input
                  type="number"
                  defaultValue={p.sortOrder}
                  onBlur={(e) =>
                    updateProject(p.id, { sortOrder: Number(e.target.value) || 0 })
                  }
                  className={inputCls}
                />
              </div>
              <button
                type="button"
                onClick={() => updateProject(p.id, { isFeatured: !p.isFeatured })}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                  p.isFeatured
                    ? "bg-[#2563EB] text-white border-[#2563EB]"
                    : "bg-white text-[#0B1F3A] border-[#E2E8F0] hover:border-[#2563EB]"
                }`}
              >
                {p.isFeatured ? "Featured on Home" : "Mark Featured"}
              </button>
              <Link
                href={`/projects/${p.slug}`}
                target="_blank"
                className="p-2.5 rounded-xl border border-[#E2E8F0] hover:bg-[#F4F7FA] text-[#2563EB]"
                title="Preview public case study"
              >
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
