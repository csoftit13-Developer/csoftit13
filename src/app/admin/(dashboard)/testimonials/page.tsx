"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff, Plus, Save, Trash2 } from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import {
  AdminPageHeader,
  AdminStatusBanner,
  inputCls,
  labelCls,
  primaryBtnCls,
} from "@/components/admin/AdminUiPrimitives";

interface TestimonialDTO {
  id: string;
  authorName: string;
  authorRole: string;
  organization: string;
  quote: string;
  isPublished: boolean;
  sortOrder: number;
}

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<TestimonialDTO[]>([]);
  const [form, setForm] = useState({
    authorName: "",
    authorRole: "",
    organization: "",
    quote: "",
    isPublished: false,
    sortOrder: 1,
  });
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function load() {
    const res = await adminFetch<{ data: TestimonialDTO[] }>(
      "/api/admin/cms/testimonials"
    );
    setItems(res.data);
  }

  useEffect(() => {
    load().catch((err) => setStatus({ type: "error", text: err.message }));
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    try {
      await adminFetch("/api/admin/cms/testimonials", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setForm({
        authorName: "",
        authorRole: "",
        organization: "",
        quote: "",
        isPublished: false,
        sortOrder: items.length + 1,
      });
      setStatus({ type: "success", text: "Testimonial saved." });
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Error" });
    }
  }

  async function togglePublish(t: TestimonialDTO) {
    await adminFetch(`/api/admin/cms/testimonials/${t.id}`, {
      method: "PATCH",
      body: JSON.stringify({ ...t, isPublished: !t.isPublished }),
    });
    await load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    await adminFetch(`/api/admin/cms/testimonials/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Testimonials (Owner-Approved Only)"
        description="Optional module. Only add and publish genuine testimonials supplied and approved by the website owner."
      />
      <AdminStatusBanner status={status} />

      <form
        onSubmit={handleCreate}
        className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4"
      >
        <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
          Add Verified Testimonial
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>Author Name</label>
            <input
              type="text"
              required
              value={form.authorName}
              onChange={(e) => setForm({ ...form, authorName: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Role / Title</label>
            <input
              type="text"
              value={form.authorRole}
              onChange={(e) => setForm({ ...form, authorRole: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Organization</label>
            <input
              type="text"
              value={form.organization}
              onChange={(e) => setForm({ ...form, organization: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>
        <div>
          <label className={labelCls}>Quote</label>
          <textarea
            rows={3}
            required
            value={form.quote}
            onChange={(e) => setForm({ ...form, quote: e.target.value })}
            className={inputCls}
          />
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input
            type="checkbox"
            checked={form.isPublished}
            onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
            className="w-4 h-4 accent-[#2563EB]"
          />
          <span>Publish immediately on public website</span>
        </label>
        <button type="submit" className={primaryBtnCls}>
          <Plus className="w-4 h-4" />
          <span>Save Testimonial</span>
        </button>
      </form>

      {items.length === 0 ? (
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center text-sm text-[#64748B]">
          No testimonials added yet. Public website keeps the testimonial section hidden until real testimonials are published.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((t) => (
            <div
              key={t.id}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-card flex items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="text-sm text-[#0B1F3A]">“{t.quote}”</p>
                <p className="text-xs font-semibold text-[#64748B]">
                  {t.authorName}
                  {t.authorRole ? ` — ${t.authorRole}` : ""}
                  {t.organization ? `, ${t.organization}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => togglePublish(t)}
                  className="p-2 rounded-lg border border-[#E2E8F0]"
                  title={t.isPublished ? "Unpublish" : "Publish"}
                >
                  {t.isPublished ? (
                    <EyeOff className="w-4 h-4 text-[#64748B]" />
                  ) : (
                    <Eye className="w-4 h-4 text-[#2563EB]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(t.id)}
                  className="p-2 rounded-lg border border-[#E2E8F0] text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
