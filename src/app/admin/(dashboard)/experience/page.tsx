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

interface ExperienceDTO {
  id: string;
  company: string;
  role: string;
  location: string;
  durationLabel: string;
  isCurrent: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  isPublished: boolean;
  sortOrder: number;
}

export default function AdminExperiencePage() {
  const [items, setItems] = useState<ExperienceDTO[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [respText, setRespText] = useState("");
  const [techsText, setTechsText] = useState("");
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );
  const [form, setForm] = useState({
    company: "",
    role: "",
    location: "",
    durationLabel: "",
    isCurrent: false,
    description: "",
    isPublished: true,
    sortOrder: 1,
  });

  async function load() {
    const res = await adminFetch<{ data: ExperienceDTO[] }>("/api/admin/cms/experiences");
    setItems(res.data);
  }

  useEffect(() => {
    load().catch((err) => setStatus({ type: "error", text: err.message }));
  }, []);

  function openNew() {
    setEditingId(null);
    setForm({
      company: "",
      role: "",
      location: "",
      durationLabel: "",
      isCurrent: false,
      description: "",
      isPublished: true,
      sortOrder: items.length + 1,
    });
    setRespText("");
    setTechsText("");
    setShowEditor(true);
  }

  function openEdit(exp: ExperienceDTO) {
    setEditingId(exp.id);
    setForm({
      company: exp.company,
      role: exp.role,
      location: exp.location,
      durationLabel: exp.durationLabel,
      isCurrent: exp.isCurrent,
      description: exp.description,
      isPublished: exp.isPublished,
      sortOrder: exp.sortOrder,
    });
    setRespText((exp.responsibilities || []).join("\n"));
    setTechsText((exp.technologies || []).join(", "));
    setShowEditor(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      ...form,
      responsibilities: respText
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
        await adminFetch(`/api/admin/cms/experiences/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
      } else {
        await adminFetch("/api/admin/cms/experiences", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }
      setShowEditor(false);
      setStatus({ type: "success", text: "Experience saved." });
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Error" });
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this experience record?")) return;
    await adminFetch(`/api/admin/cms/experiences/${id}`, { method: "DELETE" });
    setStatus({ type: "success", text: "Experience deleted." });
    await load();
  }

  return (
    <div>
      <AdminPageHeader
        title="Experience Timeline"
        description="Manage career roles, organizations, durations, responsibilities, and technologies."
        actions={
          <button type="button" onClick={openNew} className={primaryBtnCls}>
            <Plus className="w-4 h-4" />
            <span>Add Role</span>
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
              {editingId ? "Edit Experience" : "New Experience"}
            </h2>
            <button type="button" onClick={() => setShowEditor(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Organization / Company</label>
              <input
                type="text"
                required
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Position / Role</label>
              <input
                type="text"
                required
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Duration</label>
              <input
                type="text"
                required
                value={form.durationLabel}
                onChange={(e) => setForm({ ...form, durationLabel: e.target.value })}
                placeholder="e.g. March 2020 – September 2022"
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
            <label className={labelCls}>Description</label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className={inputCls}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Responsibilities (one per line)</label>
              <textarea
                rows={4}
                value={respText}
                onChange={(e) => setRespText(e.target.value)}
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

          <div className="flex flex-wrap gap-6 items-center">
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
                checked={form.isCurrent}
                onChange={(e) => setForm({ ...form, isCurrent: e.target.checked })}
                className="w-4 h-4 accent-[#2563EB]"
              />
              <span>Current Role</span>
            </label>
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
              <span>Save Role</span>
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
        {items.map((exp) => (
          <div
            key={exp.id}
            className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#2563EB]">
                {exp.durationLabel} • Order {exp.sortOrder}
              </span>
              <h3 className="font-display text-lg font-bold text-[#0B1F3A]">{exp.role}</h3>
              <p className="text-sm font-semibold text-[#64748B]">{exp.company}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openEdit(exp)}
                className="p-2 rounded-lg border border-[#E2E8F0] hover:bg-[#EFF6FF] text-[#2563EB]"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(exp.id)}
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
