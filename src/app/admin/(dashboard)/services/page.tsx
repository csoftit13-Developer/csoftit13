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

interface ServiceDTO {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  illustrationUrl: string;
  benefits: string[];
  technologies: string[];
  ctaLabel: string;
  ctaUrl: string;
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
}

const EMPTY_SERVICE: Omit<ServiceDTO, "id"> = {
  slug: "",
  title: "",
  shortDescription: "",
  fullDescription: "",
  iconName: "Code2",
  illustrationUrl: "",
  benefits: [],
  technologies: [],
  ctaLabel: "Request Consultation",
  ctaUrl: "/contact",
  isFeatured: false,
  isPublished: true,
  sortOrder: 0,
};

export default function AdminServicesPage() {
  const [items, setItems] = useState<ServiceDTO[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<ServiceDTO, "id">>(EMPTY_SERVICE);
  const [benefitsText, setBenefitsText] = useState("");
  const [techsText, setTechsText] = useState("");
  const [showEditor, setShowEditor] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function load() {
    try {
      const res = await adminFetch<{ data: ServiceDTO[] }>("/api/admin/cms/services");
      setItems(res.data);
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Load failed" });
    }
  }

  useEffect(() => {
    load();
  }, []);

  function openNew() {
    setEditingId(null);
    setForm({ ...EMPTY_SERVICE, sortOrder: items.length + 1 });
    setBenefitsText("");
    setTechsText("");
    setShowEditor(true);
  }

  function openEdit(svc: ServiceDTO) {
    setEditingId(svc.id);
    setForm({
      slug: svc.slug,
      title: svc.title,
      shortDescription: svc.shortDescription,
      fullDescription: svc.fullDescription,
      iconName: svc.iconName,
      illustrationUrl: svc.illustrationUrl,
      benefits: svc.benefits || [],
      technologies: svc.technologies || [],
      ctaLabel: svc.ctaLabel,
      ctaUrl: svc.ctaUrl,
      isFeatured: svc.isFeatured,
      isPublished: svc.isPublished,
      sortOrder: svc.sortOrder,
    });
    setBenefitsText((svc.benefits || []).join("\n"));
    setTechsText((svc.technologies || []).join(", "));
    setShowEditor(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const payload = {
      ...form,
      benefits: benefitsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      technologies: techsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    try {
      if (editingId) {
        await adminFetch(`/api/admin/cms/services/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        setStatus({ type: "success", text: "Service updated." });
      } else {
        await adminFetch("/api/admin/cms/services", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setStatus({ type: "success", text: "Service created." });
      }
      setShowEditor(false);
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Save failed" });
    }
  }

  async function togglePublish(svc: ServiceDTO) {
    try {
      await adminFetch(`/api/admin/cms/services/${svc.id}`, {
        method: "PATCH",
        body: JSON.stringify({ isPublished: !svc.isPublished }),
      });
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Update failed" });
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this service permanently?")) return;
    try {
      await adminFetch(`/api/admin/cms/services/${id}`, { method: "DELETE" });
      setStatus({ type: "success", text: "Service deleted." });
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Delete failed" });
    }
  }

  return (
    <div>
      <AdminPageHeader
        title="Services Manager"
        description="Add, edit, publish/unpublish, reorder, and customize service offerings."
        actions={
          <button type="button" onClick={openNew} className={primaryBtnCls}>
            <Plus className="w-4 h-4" />
            <span>Add Service</span>
          </button>
        }
      />
      <AdminStatusBanner status={status} />

      {showEditor && (
        <form
          onSubmit={handleSave}
          className="mb-8 bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
              {editingId ? "Edit Service" : "Create Service"}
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
              <label className={labelCls}>Service Title</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>URL Slug (optional)</label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="auto-from-title"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Icon Name</label>
              <select
                value={form.iconName}
                onChange={(e) => setForm({ ...form, iconName: e.target.value })}
                className={inputCls}
              >
                {[
                  "Globe",
                  "Code2",
                  "Layers",
                  "Network",
                  "Database",
                  "Sparkles",
                  "Smartphone",
                  "GraduationCap",
                  "ShieldCheck",
                  "Layout",
                  "Server",
                  "Compass",
                ].map((ic) => (
                  <option key={ic} value={ic}>
                    {ic}
                  </option>
                ))}
              </select>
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
            <label className={labelCls}>Full Description</label>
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
              <label className={labelCls}>Benefits (one per line)</label>
              <textarea
                rows={4}
                value={benefitsText}
                onChange={(e) => setBenefitsText(e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Technologies (comma-separated)</label>
              <textarea
                rows={4}
                value={techsText}
                onChange={(e) => setTechsText(e.target.value)}
                className={inputCls}
              />
            </div>
          </div>

          <AdminUploadField
            label="Service Illustration"
            value={form.illustrationUrl}
            onChange={(v) => setForm({ ...form, illustrationUrl: v })}
            category="illustrations"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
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
            <label className="flex items-center gap-2 text-sm font-semibold pt-5">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                className="w-4 h-4 accent-[#2563EB]"
              />
              <span>Published</span>
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold pt-5">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                className="w-4 h-4 accent-[#2563EB]"
              />
              <span>Featured</span>
            </label>
          </div>

          <div className="flex gap-3">
            <button type="submit" className={primaryBtnCls}>
              <Save className="w-4 h-4" />
              <span>Save Service</span>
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

      <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs text-[#64748B] uppercase">
              <tr>
                <th className="py-3 px-4">Order</th>
                <th className="py-3 px-4">Service</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {items.map((svc) => (
                <tr key={svc.id}>
                  <td className="py-3 px-4 font-mono text-xs">{svc.sortOrder}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#0B1F3A]">{svc.title}</span>
                      {svc.isFeatured && (
                        <Star className="w-3.5 h-3.5 text-[#2563EB] fill-[#2563EB]" />
                      )}
                    </div>
                    <p className="text-xs text-[#64748B] line-clamp-1">
                      {svc.shortDescription}
                    </p>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        svc.isPublished
                          ? "bg-[#EFF6FF] text-[#2563EB]"
                          : "bg-[#F4F7FA] text-[#64748B]"
                      }`}
                    >
                      {svc.isPublished ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => togglePublish(svc)}
                        className="p-2 rounded-lg border border-[#E2E8F0] hover:bg-[#F4F7FA]"
                        title={svc.isPublished ? "Unpublish" : "Publish"}
                      >
                        {svc.isPublished ? (
                          <EyeOff className="w-4 h-4 text-[#64748B]" />
                        ) : (
                          <Eye className="w-4 h-4 text-[#2563EB]" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(svc)}
                        className="p-2 rounded-lg border border-[#E2E8F0] hover:bg-[#EFF6FF] text-[#2563EB]"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(svc.id)}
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
    </div>
  );
}
