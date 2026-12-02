"use client";

import { useEffect, useState } from "react";
import { Edit2, Plus, Save, Trash2, X } from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import {
  AdminPageHeader,
  AdminStatusBanner,
  inputCls,
  labelCls,
  primaryBtnCls,
  secondaryBtnCls,
} from "@/components/admin/AdminUiPrimitives";

interface EducationDTO {
  id: string;
  degree: string;
  institution: string;
  location: string;
  yearLabel: string;
  recognition: string;
  highlights: string;
  isPublished: boolean;
  sortOrder: number;
}

export default function AdminEducationPage() {
  const [items, setItems] = useState<EducationDTO[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );
  const [form, setForm] = useState({
    degree: "",
    institution: "",
    location: "",
    yearLabel: "",
    recognition: "",
    highlights: "",
    isPublished: true,
    sortOrder: 1,
  });

  async function load() {
    const res = await adminFetch<{ data: EducationDTO[] }>("/api/admin/cms/education");
    setItems(res.data);
  }

  useEffect(() => {
    load().catch((err) => setStatus({ type: "error", text: err.message }));
  }, []);

  function openNew() {
    setEditingId(null);
    setForm({
      degree: "",
      institution: "",
      location: "",
      yearLabel: "",
      recognition: "",
      highlights: "",
      isPublished: true,
      sortOrder: items.length + 1,
    });
    setShowEditor(true);
  }

  function openEdit(edu: EducationDTO) {
    setEditingId(edu.id);
    setForm({
      degree: edu.degree,
      institution: edu.institution,
      location: edu.location,
      yearLabel: edu.yearLabel,
      recognition: edu.recognition,
      highlights: edu.highlights,
      isPublished: edu.isPublished,
      sortOrder: edu.sortOrder,
    });
    setShowEditor(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    try {
      if (editingId) {
        await adminFetch(`/api/admin/cms/education/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(form),
        });
      } else {
        await adminFetch("/api/admin/cms/education", {
          method: "POST",
          body: JSON.stringify(form),
        });
      }
      setShowEditor(false);
      setStatus({ type: "success", text: "Education record saved." });
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Error" });
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this education record?")) return;
    await adminFetch(`/api/admin/cms/education/${id}`, { method: "DELETE" });
    setStatus({ type: "success", text: "Education record deleted." });
    await load();
  }

  return (
    <div>
      <AdminPageHeader
        title="Education & Academic Recognition"
        description="Manage degrees, universities, graduation years, and academic honors."
        actions={
          <button type="button" onClick={openNew} className={primaryBtnCls}>
            <Plus className="w-4 h-4" />
            <span>Add Education</span>
          </button>
        }
      />
      <AdminStatusBanner status={status} />

      {showEditor && (
        <form
          onSubmit={handleSave}
          className="mb-8 bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4"
        >
          <div className="flex justify-between items-center">
            <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
              {editingId ? "Edit Education" : "Add Education"}
            </h2>
            <button type="button" onClick={() => setShowEditor(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Degree / Qualification</label>
              <input
                type="text"
                required
                value={form.degree}
                onChange={(e) => setForm({ ...form, degree: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Institution / University</label>
              <input
                type="text"
                required
                value={form.institution}
                onChange={(e) => setForm({ ...form, institution: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Year</label>
              <input
                type="text"
                required
                value={form.yearLabel}
                onChange={(e) => setForm({ ...form, yearLabel: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Location</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Academic Recognition (optional)</label>
            <input
              type="text"
              value={form.recognition}
              onChange={(e) => setForm({ ...form, recognition: e.target.value })}
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Highlights / Focus (optional)</label>
            <textarea
              rows={2}
              value={form.highlights}
              onChange={(e) => setForm({ ...form, highlights: e.target.value })}
              className={inputCls}
            />
          </div>

          <div className="flex gap-6 items-center">
            <div className="w-28">
              <label className={labelCls}>Order</label>
              <input
                type="number"
                value={form.sortOrder}
                onChange={(e) =>
                  setForm({ ...form, sortOrder: Number(e.target.value) || 0 })
                }
                className={inputCls}
              />
            </div>
            <label className="flex items-center gap-2 text-sm font-semibold pt-4">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                className="w-4 h-4 accent-[#2563EB]"
              />
              <span>Published</span>
            </label>
          </div>

          <div className="flex gap-3">
            <button type="submit" className={primaryBtnCls}>
              <Save className="w-4 h-4" />
              <span>Save</span>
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

      <div className="space-y-4">
        {items.map((edu) => (
          <div
            key={edu.id}
            className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#2563EB]">
                {edu.yearLabel} {edu.location ? `• ${edu.location}` : ""}
              </span>
              <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                {edu.degree}
              </h3>
              <p className="text-sm text-[#64748B]">{edu.institution}</p>
              {edu.recognition && (
                <p className="text-xs font-semibold text-[#0B1F3A] bg-[#EFF6FF] inline-block px-2.5 py-1 rounded-lg mt-1">
                  {edu.recognition}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openEdit(edu)}
                className="p-2 rounded-lg border border-[#E2E8F0] hover:bg-[#EFF6FF] text-[#2563EB]"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(edu.id)}
                className="p-2 rounded-lg border border-[#E2E8F0] hover:bg-red-50 text-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
