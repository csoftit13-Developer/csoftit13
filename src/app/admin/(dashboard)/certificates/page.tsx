"use client";

import { useEffect, useState } from "react";
import { Edit2, Eye, EyeOff, Plus, Save, Trash2, X } from "lucide-react";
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

interface CertificateDTO {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  description: string;
  imageUrl: string;
  fileUrl: string;
  isPlaceholder: boolean;
  isPublished: boolean;
  sortOrder: number;
}

export default function AdminCertificatesPage() {
  const [items, setItems] = useState<CertificateDTO[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );
  const [form, setForm] = useState({
    title: "",
    issuer: "",
    issueDate: "",
    description: "",
    imageUrl: "",
    fileUrl: "",
    isPlaceholder: true,
    isPublished: true,
    sortOrder: 1,
  });

  async function load() {
    const res = await adminFetch<{ data: CertificateDTO[] }>(
      "/api/admin/cms/certificates"
    );
    setItems(res.data);
  }

  useEffect(() => {
    load().catch((err) => setStatus({ type: "error", text: err.message }));
  }, []);

  function openNew() {
    setEditingId(null);
    setForm({
      title: "",
      issuer: "",
      issueDate: "",
      description: "",
      imageUrl: "/assets/certificates/learningplex-certificate-placeholder.svg",
      fileUrl: "",
      isPlaceholder: true,
      isPublished: true,
      sortOrder: items.length + 1,
    });
    setShowEditor(true);
  }

  function openEdit(cert: CertificateDTO) {
    setEditingId(cert.id);
    setForm({
      title: cert.title,
      issuer: cert.issuer,
      issueDate: cert.issueDate,
      description: cert.description,
      imageUrl: cert.imageUrl,
      fileUrl: cert.fileUrl,
      isPlaceholder: cert.isPlaceholder,
      isPublished: cert.isPublished,
      sortOrder: cert.sortOrder,
    });
    setShowEditor(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    try {
      if (editingId) {
        await adminFetch(`/api/admin/cms/certificates/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(form),
        });
      } else {
        await adminFetch("/api/admin/cms/certificates", {
          method: "POST",
          body: JSON.stringify(form),
        });
      }
      setShowEditor(false);
      setStatus({ type: "success", text: "Certificate saved." });
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Error" });
    }
  }

  async function togglePublish(cert: CertificateDTO) {
    await adminFetch(`/api/admin/cms/certificates/${cert.id}`, {
      method: "PATCH",
      body: JSON.stringify({ isPublished: !cert.isPublished }),
    });
    await load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this certificate record?")) return;
    await adminFetch(`/api/admin/cms/certificates/${id}`, { method: "DELETE" });
    setStatus({ type: "success", text: "Certificate deleted." });
    await load();
  }

  return (
    <div>
      <AdminPageHeader
        title="Certificates & Recognition"
        description="Upload authentic certificate scans or downloadable PDFs, edit issuer/dates, and control visibility."
        actions={
          <button type="button" onClick={openNew} className={primaryBtnCls}>
            <Plus className="w-4 h-4" />
            <span>Add Certificate</span>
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
              {editingId ? "Edit Certificate" : "Add Certificate"}
            </h2>
            <button type="button" onClick={() => setShowEditor(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <label className={labelCls}>Title</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Issuing Organization</label>
              <input
                type="text"
                required
                value={form.issuer}
                onChange={(e) => setForm({ ...form, issuer: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Issue Date</label>
              <input
                type="text"
                required
                value={form.issueDate}
                onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AdminUploadField
              label="Certificate Image (PNG / JPG / WebP)"
              value={form.imageUrl}
              onChange={(url) =>
                setForm({
                  ...form,
                  imageUrl: url,
                  isPlaceholder: url.includes("placeholder"),
                })
              }
              category="certificates"
              hint="Uploading a real certificate image automatically clears the placeholder notice."
            />
            <AdminUploadField
              label="Downloadable Certificate File (Optional PDF or Image)"
              value={form.fileUrl}
              onChange={(url) =>
                setForm({
                  ...form,
                  fileUrl: url,
                  isPlaceholder: url ? false : form.isPlaceholder,
                })
              }
              category="certificates"
              accept="image/png,image/jpeg,image/webp,application/pdf"
              hint="When provided and placeholder is unchecked, visitors get a Download Certificate button."
            />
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
                checked={form.isPlaceholder}
                onChange={(e) => setForm({ ...form, isPlaceholder: e.target.checked })}
                className="w-4 h-4 accent-[#2563EB]"
              />
              <span>Currently Placeholder</span>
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
              <span>Save Certificate</span>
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
        {items.map((cert) => (
          <div
            key={cert.id}
            className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              {cert.imageUrl && (
                <img
                  src={cert.imageUrl}
                  alt={cert.title}
                  className="w-24 h-16 object-cover rounded-lg border border-[#E2E8F0] shrink-0"
                />
              )}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[#2563EB]">
                    {cert.issuer} • {cert.issueDate}
                  </span>
                  {cert.isPlaceholder && (
                    <span className="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold">
                      Placeholder
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                  {cert.title}
                </h3>
                <p className="text-xs text-[#64748B]">{cert.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => togglePublish(cert)}
                className="p-2 rounded-lg border border-[#E2E8F0] hover:bg-[#F4F7FA]"
              >
                {cert.isPublished ? (
                  <EyeOff className="w-4 h-4 text-[#64748B]" />
                ) : (
                  <Eye className="w-4 h-4 text-[#2563EB]" />
                )}
              </button>
              <button
                type="button"
                onClick={() => openEdit(cert)}
                className="p-2 rounded-lg border border-[#E2E8F0] hover:bg-[#EFF6FF] text-[#2563EB]"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(cert.id)}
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
