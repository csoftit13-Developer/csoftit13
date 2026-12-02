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

interface SettingsDTO {
  siteTitle: string;
  brandName: string;
  taglinePrimary: string;
  taglineSecondary: string;
  siteDescription: string;
  logoUrl: string;
  logoCompactUrl: string;
  logoIconUrl: string;
  faviconUrl: string;
  ogImageUrl: string;
  contactEmail: string;
  linkedinUrl: string;
  footerDescription: string;
  copyrightText: string;
  privacyPolicyText: string;
  termsText: string;
}

export default function AdminSettingsPage() {
  const [form, setForm] = useState<SettingsDTO | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  useEffect(() => {
    adminFetch<{ data: SettingsDTO }>("/api/admin/cms/settings")
      .then((res) => setForm(res.data))
      .catch((err) => setStatus({ type: "error", text: err.message }));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setStatus(null);
    try {
      const res = await adminFetch<{ data: SettingsDTO }>("/api/admin/cms/settings", {
        method: "PUT",
        body: JSON.stringify(form),
      });
      setForm(res.data);
      setStatus({ type: "success", text: "Website settings saved and published." });
    } catch (err) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to save settings.",
      });
    } finally {
      setSaving(false);
    }
  }

  if (!form) {
    return <div className="p-6 text-sm text-[#64748B]">Loading website settings...</div>;
  }

  return (
    <div>
      <AdminPageHeader
        title="Website Settings"
        description="Manage global branding, logos, taglines, contact details, footer, and legal policies."
      />
      <AdminStatusBanner status={status} />

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-card space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelCls}>Brand Name</label>
            <input
              type="text"
              required
              value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Website Title</label>
            <input
              type="text"
              required
              value={form.siteTitle}
              onChange={(e) => setForm({ ...form, siteTitle: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Primary Tagline</label>
            <input
              type="text"
              required
              value={form.taglinePrimary}
              onChange={(e) => setForm({ ...form, taglinePrimary: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Secondary Tagline</label>
            <input
              type="text"
              required
              value={form.taglineSecondary}
              onChange={(e) => setForm({ ...form, taglineSecondary: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Contact Email</label>
            <input
              type="email"
              required
              value={form.contactEmail}
              onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>LinkedIn URL</label>
            <input
              type="url"
              required
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Global Website Description</label>
          <textarea
            rows={2}
            value={form.siteDescription}
            onChange={(e) => setForm({ ...form, siteDescription: e.target.value })}
            className={inputCls}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <AdminUploadField
            label="Primary Header Logo"
            value={form.logoUrl}
            onChange={(v) => setForm({ ...form, logoUrl: v })}
            category="logos"
          />
          <AdminUploadField
            label="Compact Logo"
            value={form.logoCompactUrl}
            onChange={(v) => setForm({ ...form, logoCompactUrl: v })}
            category="logos"
          />
          <AdminUploadField
            label="Icon-Only Logo"
            value={form.logoIconUrl}
            onChange={(v) => setForm({ ...form, logoIconUrl: v })}
            category="logos"
          />
          <AdminUploadField
            label="Open Graph Share Image"
            value={form.ogImageUrl}
            onChange={(v) => setForm({ ...form, ogImageUrl: v })}
            category="social"
          />
        </div>

        <div>
          <label className={labelCls}>Footer Description</label>
          <textarea
            rows={3}
            value={form.footerDescription}
            onChange={(e) => setForm({ ...form, footerDescription: e.target.value })}
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Copyright Text</label>
          <input
            type="text"
            value={form.copyrightText}
            onChange={(e) => setForm({ ...form, copyrightText: e.target.value })}
            className={inputCls}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelCls}>Privacy Policy Content</label>
            <textarea
              rows={5}
              value={form.privacyPolicyText}
              onChange={(e) => setForm({ ...form, privacyPolicyText: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Terms of Use Content</label>
            <textarea
              rows={5}
              value={form.termsText}
              onChange={(e) => setForm({ ...form, termsText: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <button type="submit" disabled={saving} className={primaryBtnCls}>
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save Website Settings"}</span>
        </button>
      </form>
    </div>
  );
}
