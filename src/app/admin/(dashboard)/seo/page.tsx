"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import {
  AdminPageHeader,
  AdminStatusBanner,
  AdminUploadField,
  inputCls,
  labelCls,
  primaryBtnCls,
} from "@/components/admin/AdminUiPrimitives";

interface SeoDTO {
  id: string;
  pageKey: string;
  pageTitle: string;
  metaDescription: string;
  keywords: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImageUrl: string;
  noIndex: boolean;
}

export default function AdminSeoPage() {
  const [items, setItems] = useState<SeoDTO[]>([]);
  const [selectedKey, setSelectedKey] = useState("home");
  const [form, setForm] = useState<SeoDTO | null>(null);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function load() {
    const res = await adminFetch<{ data: SeoDTO[] }>("/api/admin/cms/seo");
    setItems(res.data);
    const match = res.data.find((s) => s.pageKey === selectedKey) || res.data[0];
    if (match) {
      setSelectedKey(match.pageKey);
      setForm(match);
    }
  }

  useEffect(() => {
    load().catch((err) => setStatus({ type: "error", text: err.message }));
  }, []);

  function selectPage(key: string) {
    setSelectedKey(key);
    const match = items.find((s) => s.pageKey === key);
    if (match) setForm(match);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setStatus(null);
    try {
      await adminFetch(`/api/admin/cms/seo/${form.id}`, {
        method: "PATCH",
        body: JSON.stringify(form),
      });
      setStatus({ type: "success", text: `SEO settings saved for "${form.pageKey}".` });
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Save failed" });
    }
  }

  return (
    <div>
      <AdminPageHeader
        title="SEO & Open Graph Manager"
        description="Manage page titles, meta descriptions, keywords, canonical URLs, and social sharing metadata."
      />
      <AdminStatusBanner status={status} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white border border-[#E2E8F0] rounded-2xl p-4 shadow-card space-y-1.5 h-fit">
          <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] px-3 py-2">
            Pages
          </p>
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectPage(item.pageKey)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                selectedKey === item.pageKey
                  ? "bg-[#EFF6FF] text-[#2563EB]"
                  : "text-[#0B1F3A] hover:bg-[#F4F7FA]"
              }`}
            >
              /{item.pageKey === "home" ? "" : item.pageKey}
            </button>
          ))}
        </div>

        <div className="lg:col-span-8">
          {form && (
            <form
              onSubmit={handleSave}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
                SEO for: /{form.pageKey === "home" ? "" : form.pageKey}
              </h2>
              <div>
                <label className={labelCls}>Page Title</label>
                <input
                  type="text"
                  required
                  value={form.pageTitle}
                  onChange={(e) => setForm({ ...form, pageTitle: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Meta Description</label>
                <textarea
                  rows={3}
                  required
                  value={form.metaDescription}
                  onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Keywords</label>
                <input
                  type="text"
                  value={form.keywords}
                  onChange={(e) => setForm({ ...form, keywords: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Canonical URL (optional override)</label>
                <input
                  type="text"
                  value={form.canonicalUrl}
                  onChange={(e) => setForm({ ...form, canonicalUrl: e.target.value })}
                  placeholder="Leave blank for automatic canonical URL"
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>OG Title</label>
                  <input
                    type="text"
                    value={form.ogTitle}
                    onChange={(e) => setForm({ ...form, ogTitle: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>OG Description</label>
                  <input
                    type="text"
                    value={form.ogDescription}
                    onChange={(e) => setForm({ ...form, ogDescription: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>
              <AdminUploadField
                label="OG Share Image"
                value={form.ogImageUrl}
                onChange={(v) => setForm({ ...form, ogImageUrl: v })}
                category="social"
              />
              <label className="flex items-center gap-2 text-sm font-semibold">
                <input
                  type="checkbox"
                  checked={form.noIndex}
                  onChange={(e) => setForm({ ...form, noIndex: e.target.checked })}
                  className="w-4 h-4 accent-[#2563EB]"
                />
                <span>Hide from search engines (noindex)</span>
              </label>
              <button type="submit" className={primaryBtnCls}>
                <Save className="w-4 h-4" />
                <span>Save SEO Settings</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
