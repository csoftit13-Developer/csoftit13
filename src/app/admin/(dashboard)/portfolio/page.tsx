"use client";

import { useEffect, useState } from "react";
import { Edit2, Eye, EyeOff, Plus, Save, Star, Trash2, X } from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import {
  AdminPageHeader,
  AdminStatusBanner,
  AdminUploadField,
  inputCls,
  labelCls,
  primaryBtnCls,
  secondaryBtnCls,
} from "@/components/admin/AdminUiPrimitives";

interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
  sortOrder: number;
}

interface ProjectDTO {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  overview: string;
  purpose: string;
  academicContext: string;
  implementationOverview: string;
  roleAndContribution: string;
  timelineLabel: string;
  launchDate: string;
  status: string;
  isFeatured: boolean;
  isPublished: boolean;
  officialPageUrl: string;
  liveUrl: string;
  coverImageUrl: string;
  technologies: string[];
  sortOrder: number;
  categoryId: string;
  category: CategoryDTO;
  images: { id?: string; imageUrl: string; caption: string; altText: string }[];
}

export default function AdminPortfolioPage() {
  const [projects, setProjects] = useState<ProjectDTO[]>([]);
  const [categories, setCategories] = useState<CategoryDTO[]>([]);
  const [newCatName, setNewCatName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [techsText, setTechsText] = useState("");
  const [galleryUrlsText, setGalleryUrlsText] = useState("");
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const [form, setForm] = useState({
    slug: "",
    title: "",
    shortDescription: "",
    fullDescription: "",
    overview: "",
    purpose: "",
    academicContext: "",
    implementationOverview: "",
    roleAndContribution: "",
    timelineLabel: "",
    launchDate: "",
    status: "Completed",
    isFeatured: false,
    isPublished: true,
    officialPageUrl: "",
    liveUrl: "",
    coverImageUrl: "",
    sortOrder: 1,
    categoryId: "",
  });

  async function load() {
    try {
      const [pRes, cRes] = await Promise.all([
        adminFetch<{ data: ProjectDTO[] }>("/api/admin/cms/projects"),
        adminFetch<{ data: CategoryDTO[] }>("/api/admin/cms/project-categories"),
      ]);
      setProjects(pRes.data);
      setCategories(cRes.data);
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Load failed" });
    }
  }

  useEffect(() => {
    load();
  }, []);

  function openNew() {
    setEditingId(null);
    setForm({
      slug: "",
      title: "",
      shortDescription: "",
      fullDescription: "",
      overview: "",
      purpose: "",
      academicContext: "",
      implementationOverview: "",
      roleAndContribution: "",
      timelineLabel: "",
      launchDate: "",
      status: "Completed",
      isFeatured: false,
      isPublished: true,
      officialPageUrl: "",
      liveUrl: "",
      coverImageUrl: "",
      sortOrder: projects.length + 1,
      categoryId: categories[0]?.id || "",
    });
    setTechsText("");
    setGalleryUrlsText("");
    setShowEditor(true);
  }

  function openEdit(p: ProjectDTO) {
    setEditingId(p.id);
    setForm({
      slug: p.slug,
      title: p.title,
      shortDescription: p.shortDescription,
      fullDescription: p.fullDescription,
      overview: p.overview,
      purpose: p.purpose,
      academicContext: p.academicContext,
      implementationOverview: p.implementationOverview,
      roleAndContribution: p.roleAndContribution,
      timelineLabel: p.timelineLabel,
      launchDate: p.launchDate,
      status: p.status,
      isFeatured: p.isFeatured,
      isPublished: p.isPublished,
      officialPageUrl: p.officialPageUrl,
      liveUrl: p.liveUrl,
      coverImageUrl: p.coverImageUrl,
      sortOrder: p.sortOrder,
      categoryId: p.categoryId,
    });
    setTechsText((p.technologies || []).join(", "));
    setGalleryUrlsText((p.images || []).map((i) => i.imageUrl).join("\n"));
    setShowEditor(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const galleryImages = galleryUrlsText
      .split("\n")
      .map((u) => u.trim())
      .filter(Boolean)
      .map((imageUrl) => ({
        imageUrl,
        caption: "",
        altText: form.title,
      }));

    const payload = {
      ...form,
      technologies: techsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      galleryImages,
    };

    try {
      if (editingId) {
        await adminFetch(`/api/admin/cms/projects/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        setStatus({ type: "success", text: "Project updated." });
      } else {
        await adminFetch("/api/admin/cms/projects", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setStatus({ type: "success", text: "Project created." });
      }
      setShowEditor(false);
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Save failed" });
    }
  }

  async function handleAddCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!newCatName.trim()) return;
    try {
      await adminFetch("/api/admin/cms/project-categories", {
        method: "POST",
        body: JSON.stringify({
          name: newCatName.trim(),
          sortOrder: categories.length + 1,
        }),
      });
      setNewCatName("");
      setStatus({ type: "success", text: "Category added." });
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Error" });
    }
  }

  async function togglePublish(p: ProjectDTO) {
    await adminFetch(`/api/admin/cms/projects/${p.id}`, {
      method: "PATCH",
      body: JSON.stringify({ isPublished: !p.isPublished }),
    });
    await load();
  }

  async function toggleFeatured(p: ProjectDTO) {
    await adminFetch(`/api/admin/cms/projects/${p.id}`, {
      method: "PATCH",
      body: JSON.stringify({ isFeatured: !p.isFeatured }),
    });
    await load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this project permanently?")) return;
    await adminFetch(`/api/admin/cms/projects/${id}`, { method: "DELETE" });
    setStatus({ type: "success", text: "Project deleted." });
    await load();
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Portfolio & Projects"
        description="Manage portfolio projects, categories, featured flags, cover uploads, gallery images, and publishing status."
        actions={
          <button type="button" onClick={openNew} className={primaryBtnCls}>
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        }
      />
      <AdminStatusBanner status={status} />

      {showEditor && (
        <form
          onSubmit={handleSave}
          className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
              {editingId ? "Edit Project" : "New Project"}
            </h2>
            <button
              type="button"
              onClick={() => setShowEditor(false)}
              className="p-1.5 rounded-lg hover:bg-[#F4F7FA]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={labelCls}>Project Title</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Category</label>
              <select
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                className={inputCls}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>Status</label>
              <input
                type="text"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={labelCls}>Slug</label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="auto-from-title"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Launch Date</label>
              <input
                type="text"
                value={form.launchDate}
                onChange={(e) => setForm({ ...form, launchDate: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Sort Order</label>
              <input
                type="number"
                value={form.sortOrder}
                onChange={(e) =>
                  setForm({ ...form, sortOrder: Number(e.target.value) || 0 })
                }
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Short Description</label>
            <textarea
              rows={2}
              required
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Full Description / Case Study Summary</label>
            <textarea
              rows={4}
              required
              value={form.fullDescription}
              onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
              className={inputCls}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Purpose &amp; Context</label>
              <textarea
                rows={3}
                value={form.purpose}
                onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Role &amp; Contribution</label>
              <textarea
                rows={3}
                value={form.roleAndContribution}
                onChange={(e) =>
                  setForm({ ...form, roleAndContribution: e.target.value })
                }
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Official Project Page URL (optional)</label>
              <input
                type="text"
                value={form.officialPageUrl}
                onChange={(e) => setForm({ ...form, officialPageUrl: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Live Website / LMS URL (optional)</label>
              <input
                type="text"
                value={form.liveUrl}
                onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <AdminUploadField
            label="Cover Image"
            value={form.coverImageUrl}
            onChange={(v) => setForm({ ...form, coverImageUrl: v })}
            category="projects"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Technologies (comma-separated)</label>
              <input
                type="text"
                value={techsText}
                onChange={(e) => setTechsText(e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Gallery Image URLs (one per line)</label>
              <textarea
                rows={2}
                value={galleryUrlsText}
                onChange={(e) => setGalleryUrlsText(e.target.value)}
                className={inputCls}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                className="w-4 h-4 accent-[#2563EB]"
              />
              <span>Published</span>
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                className="w-4 h-4 accent-[#2563EB]"
              />
              <span>Featured Project</span>
            </label>
          </div>

          <div className="flex gap-3">
            <button type="submit" className={primaryBtnCls}>
              <Save className="w-4 h-4" />
              <span>Save Project</span>
            </button>
            <button
              type="button"
              onClick={() => setShowEditor(false)}
              className={secondaryBtnCls}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Projects Table */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs text-[#64748B] uppercase">
              <tr>
                <th className="py-3 px-4">Order</th>
                <th className="py-3 px-4">Project</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {projects.map((p) => (
                <tr key={p.id}>
                  <td className="py-3 px-4 font-mono text-xs">{p.sortOrder}</td>
                  <td className="py-3 px-4">
                    <p className="font-semibold text-[#0B1F3A]">{p.title}</p>
                    <p className="text-xs text-[#64748B] line-clamp-1">
                      {p.shortDescription}
                    </p>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-1 rounded-md bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold">
                      {p.category?.name}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        p.isPublished
                          ? "bg-[#EFF6FF] text-[#2563EB]"
                          : "bg-[#F4F7FA] text-[#64748B]"
                      }`}
                    >
                      {p.isPublished ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => toggleFeatured(p)}
                        className="p-2 rounded-lg border border-[#E2E8F0] hover:bg-[#EFF6FF]"
                        title="Toggle Featured"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            p.isFeatured
                              ? "text-[#2563EB] fill-[#2563EB]"
                              : "text-[#64748B]"
                          }`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => togglePublish(p)}
                        className="p-2 rounded-lg border border-[#E2E8F0] hover:bg-[#F4F7FA]"
                        title="Publish / Unpublish"
                      >
                        {p.isPublished ? (
                          <EyeOff className="w-4 h-4 text-[#64748B]" />
                        ) : (
                          <Eye className="w-4 h-4 text-[#2563EB]" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="p-2 rounded-lg border border-[#E2E8F0] hover:bg-[#EFF6FF] text-[#2563EB]"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id)}
                        className="p-2 rounded-lg border border-[#E2E8F0] hover:bg-red-50 text-red-600"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Category Manager */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4">
        <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
          Portfolio Categories
        </h2>
        <form onSubmit={handleAddCategory} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="New category name"
            className={inputCls}
          />
          <button type="submit" className={primaryBtnCls}>
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </form>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <span
              key={c.id}
              className="px-3 py-1.5 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0] text-xs font-semibold text-[#0B1F3A]"
            >
              {c.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
