"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import {
  AdminPageHeader,
  AdminStatusBanner,
  inputCls,
  labelCls,
  primaryBtnCls,
} from "@/components/admin/AdminUiPrimitives";

interface WebMgmtDTO {
  heroTitle: string;
  heroSubtitle: string;
  overviewTitle: string;
  overviewBody: string;
  processSteps: { title: string; description: string }[];
  supportFeatures: string[];
  maintenanceWorkflow: { phase: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
  ctaSubtitle: string;
}

export default function AdminWebsiteManagementPage() {
  const [form, setForm] = useState<WebMgmtDTO | null>(null);
  const [featuresText, setFeaturesText] = useState("");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  useEffect(() => {
    adminFetch<{ data: WebMgmtDTO }>("/api/admin/cms/website-management")
      .then((res) => {
        setForm(res.data);
        setFeaturesText(
          Array.isArray(res.data.supportFeatures)
            ? res.data.supportFeatures.join("\n")
            : ""
        );
      })
      .catch((err) => setStatus({ type: "error", text: err.message }));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setStatus(null);
    try {
      const payload = {
        ...form,
        supportFeatures: featuresText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const res = await adminFetch<{ data: WebMgmtDTO }>(
        "/api/admin/cms/website-management",
        {
          method: "PUT",
          body: JSON.stringify(payload),
        }
      );
      setForm(res.data);
      setStatus({ type: "success", text: "Website Management page updated." });
    } catch (err) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Save failed.",
      });
    } finally {
      setSaving(false);
    }
  }

  if (!form) return <div className="p-6 text-sm text-[#64748B]">Loading editor...</div>;

  return (
    <div>
      <AdminPageHeader
        title="Website Management Page"
        description="Customize service overview, support offerings, process steps, workflow, and FAQs."
      />
      <AdminStatusBanner status={status} />

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4">
          <div>
            <label className={labelCls}>Hero Title</label>
            <input
              type="text"
              value={form.heroTitle}
              onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Hero Subtitle</label>
            <textarea
              rows={2}
              value={form.heroSubtitle}
              onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Overview Title</label>
            <input
              type="text"
              value={form.overviewTitle}
              onChange={(e) => setForm({ ...form, overviewTitle: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Overview Body</label>
            <textarea
              rows={3}
              value={form.overviewBody}
              onChange={(e) => setForm({ ...form, overviewBody: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Support Features (one per line)</label>
            <textarea
              rows={7}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B1F3A]">FAQs</h2>
          {form.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2"
            >
              <input
                type="text"
                value={faq.question}
                onChange={(e) => {
                  const next = [...form.faqs];
                  next[idx] = { ...next[idx], question: e.target.value };
                  setForm({ ...form, faqs: next });
                }}
                placeholder="Question"
                className={inputCls}
              />
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) => {
                  const next = [...form.faqs];
                  next[idx] = { ...next[idx], answer: e.target.value };
                  setForm({ ...form, faqs: next });
                }}
                placeholder="Answer"
                className={inputCls}
              />
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4">
          <div>
            <label className={labelCls}>CTA Title</label>
            <input
              type="text"
              value={form.ctaTitle}
              onChange={(e) => setForm({ ...form, ctaTitle: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>CTA Subtitle</label>
            <textarea
              rows={2}
              value={form.ctaSubtitle}
              onChange={(e) => setForm({ ...form, ctaSubtitle: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <button type="submit" disabled={saving} className={primaryBtnCls}>
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save Website Management"}</span>
        </button>
      </form>
    </div>
  );
}
