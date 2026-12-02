"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Save } from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import {
  AdminPageHeader,
  AdminStatusBanner,
  AdminUploadField,
  inputCls,
  labelCls,
  primaryBtnCls,
} from "@/components/admin/AdminUiPrimitives";

interface SectionCfg {
  key: string;
  label: string;
  visible: boolean;
  order: number;
}

interface HomepageDTO {
  heroHeadline: string;
  heroSubheadline: string;
  heroSupportingText: string;
  heroPrimaryCtaLabel: string;
  heroPrimaryCtaUrl: string;
  heroSecondaryCtaLabel: string;
  heroSecondaryCtaUrl: string;
  heroTertiaryCtaLabel: string;
  heroTertiaryCtaUrl: string;
  heroImageUrl: string;
  introTitle: string;
  introBody: string;
  servicesSectionTitle: string;
  servicesSectionSubtitle: string;
  featuredSectionTitle: string;
  featuredSectionSubtitle: string;
  portfolioSectionTitle: string;
  portfolioSectionSubtitle: string;
  experienceSectionTitle: string;
  skillsSectionTitle: string;
  recognitionSectionTitle: string;
  websiteMgmtTitle: string;
  websiteMgmtSubtitle: string;
  contactCtaTitle: string;
  contactCtaSubtitle: string;
  contactCtaButtonLabel: string;
  sectionConfig: SectionCfg[];
}

export default function AdminHomepagePage() {
  const [form, setForm] = useState<HomepageDTO | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  useEffect(() => {
    adminFetch<{ data: HomepageDTO }>("/api/admin/cms/homepage")
      .then((res) => setForm(res.data))
      .catch((err) => setStatus({ type: "error", text: err.message }));
  }, []);

  function moveSection(index: number, dir: -1 | 1) {
    if (!form) return;
    const list = [...form.sectionConfig].sort((a, b) => a.order - b.order);
    const target = index + dir;
    if (target < 0 || target >= list.length) return;
    const tmp = list[index];
    list[index] = list[target];
    list[target] = tmp;
    const reordered = list.map((s, idx) => ({ ...s, order: idx + 1 }));
    setForm({ ...form, sectionConfig: reordered });
  }

  function toggleSection(key: string) {
    if (!form) return;
    setForm({
      ...form,
      sectionConfig: form.sectionConfig.map((s) =>
        s.key === key ? { ...s, visible: !s.visible } : s
      ),
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setStatus(null);
    try {
      const res = await adminFetch<{ data: HomepageDTO }>("/api/admin/cms/homepage", {
        method: "PUT",
        body: JSON.stringify(form),
      });
      setForm(res.data);
      setStatus({ type: "success", text: "Homepage content and section layout saved." });
    } catch (err) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Save failed.",
      });
    } finally {
      setSaving(false);
    }
  }

  if (!form) return <div className="p-6 text-sm text-[#64748B]">Loading homepage editor...</div>;

  const sortedSections = [...(form.sectionConfig || [])].sort((a, b) => a.order - b.order);

  return (
    <div>
      <AdminPageHeader
        title="Homepage Manager"
        description="Edit hero copy, CTA buttons, section headings, visibility, and vertical section order."
      />
      <AdminStatusBanner status={status} />

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-5">
          <h2 className="font-display text-lg font-bold text-[#0B1F3A]">Hero Section</h2>
          <div>
            <label className={labelCls}>Hero Headline</label>
            <input
              type="text"
              value={form.heroHeadline}
              onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Hero Subheadline</label>
            <textarea
              rows={2}
              value={form.heroSubheadline}
              onChange={(e) => setForm({ ...form, heroSubheadline: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Supporting Text</label>
            <textarea
              rows={2}
              value={form.heroSupportingText}
              onChange={(e) => setForm({ ...form, heroSupportingText: e.target.value })}
              className={inputCls}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className={labelCls}>Primary CTA Label &amp; URL</label>
              <input
                type="text"
                value={form.heroPrimaryCtaLabel}
                onChange={(e) => setForm({ ...form, heroPrimaryCtaLabel: e.target.value })}
                className={inputCls}
              />
              <input
                type="text"
                value={form.heroPrimaryCtaUrl}
                onChange={(e) => setForm({ ...form, heroPrimaryCtaUrl: e.target.value })}
                className={inputCls}
              />
            </div>
            <div className="space-y-2">
              <label className={labelCls}>Secondary CTA Label &amp; URL</label>
              <input
                type="text"
                value={form.heroSecondaryCtaLabel}
                onChange={(e) => setForm({ ...form, heroSecondaryCtaLabel: e.target.value })}
                className={inputCls}
              />
              <input
                type="text"
                value={form.heroSecondaryCtaUrl}
                onChange={(e) => setForm({ ...form, heroSecondaryCtaUrl: e.target.value })}
                className={inputCls}
              />
            </div>
            <div className="space-y-2">
              <label className={labelCls}>Tertiary CTA Label &amp; URL</label>
              <input
                type="text"
                value={form.heroTertiaryCtaLabel}
                onChange={(e) => setForm({ ...form, heroTertiaryCtaLabel: e.target.value })}
                className={inputCls}
              />
              <input
                type="text"
                value={form.heroTertiaryCtaUrl}
                onChange={(e) => setForm({ ...form, heroTertiaryCtaUrl: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>
          <AdminUploadField
            label="Hero Illustration / Visual"
            value={form.heroImageUrl}
            onChange={(v) => setForm({ ...form, heroImageUrl: v })}
            category="illustrations"
          />
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-5">
          <h2 className="font-display text-lg font-bold text-[#0B1F3A]">Section Headings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Intro Title</label>
              <input
                type="text"
                value={form.introTitle}
                onChange={(e) => setForm({ ...form, introTitle: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Services Section Title</label>
              <input
                type="text"
                value={form.servicesSectionTitle}
                onChange={(e) => setForm({ ...form, servicesSectionTitle: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Featured Project Title</label>
              <input
                type="text"
                value={form.featuredSectionTitle}
                onChange={(e) => setForm({ ...form, featuredSectionTitle: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Portfolio Section Title</label>
              <input
                type="text"
                value={form.portfolioSectionTitle}
                onChange={(e) => setForm({ ...form, portfolioSectionTitle: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Experience Section Title</label>
              <input
                type="text"
                value={form.experienceSectionTitle}
                onChange={(e) => setForm({ ...form, experienceSectionTitle: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Skills Section Title</label>
              <input
                type="text"
                value={form.skillsSectionTitle}
                onChange={(e) => setForm({ ...form, skillsSectionTitle: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Recognition Section Title</label>
              <input
                type="text"
                value={form.recognitionSectionTitle}
                onChange={(e) => setForm({ ...form, recognitionSectionTitle: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Website Management Title</label>
              <input
                type="text"
                value={form.websiteMgmtTitle}
                onChange={(e) => setForm({ ...form, websiteMgmtTitle: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Intro Body</label>
            <textarea
              rows={3}
              value={form.introBody}
              onChange={(e) => setForm({ ...form, introBody: e.target.value })}
              className={inputCls}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Contact CTA Title</label>
              <input
                type="text"
                value={form.contactCtaTitle}
                onChange={(e) => setForm({ ...form, contactCtaTitle: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Contact CTA Button Label</label>
              <input
                type="text"
                value={form.contactCtaButtonLabel}
                onChange={(e) => setForm({ ...form, contactCtaButtonLabel: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Contact CTA Subtitle</label>
            <textarea
              rows={2}
              value={form.contactCtaSubtitle}
              onChange={(e) => setForm({ ...form, contactCtaSubtitle: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        {/* Section Visibility & Ordering */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
            Section Order &amp; Visibility
          </h2>
          <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-xl">
            {sortedSections.map((sec, idx) => (
              <div
                key={sec.key}
                className="px-4 py-3 flex items-center justify-between gap-4 bg-white first:rounded-t-xl last:rounded-b-xl"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={sec.visible}
                    onChange={() => toggleSection(sec.key)}
                    aria-label={`Toggle ${sec.label}`}
                    className="w-4 h-4 accent-[#2563EB]"
                  />
                  <span className="text-sm font-semibold text-[#0B1F3A]">
                    {sec.label}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => moveSection(idx, -1)}
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg border border-[#E2E8F0] disabled:opacity-40 hover:bg-[#F4F7FA]"
                    aria-label="Move up"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSection(idx, 1)}
                    disabled={idx === sortedSections.length - 1}
                    className="p-1.5 rounded-lg border border-[#E2E8F0] disabled:opacity-40 hover:bg-[#F4F7FA]"
                    aria-label="Move down"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button type="submit" disabled={saving} className={primaryBtnCls}>
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save Homepage Changes"}</span>
        </button>
      </form>
    </div>
  );
}
