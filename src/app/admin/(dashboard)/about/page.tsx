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

interface AboutDTO {
  title: string;
  subtitle: string;
  summary: string;
  biography: string;
  technicalJourney: string;
  developmentPhilosophy: string;
  problemSolvingApproach: string;
  currentRoleTitle: string;
  currentRoleOrg: string;
  currentRoleSummary: string;
  profileImageUrl: string;
  highlights: string[];
}

export default function AdminAboutPage() {
  const [form, setForm] = useState<AboutDTO | null>(null);
  const [highlightsText, setHighlightsText] = useState("");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  useEffect(() => {
    adminFetch<{ data: AboutDTO }>("/api/admin/cms/about")
      .then((res) => {
        setForm(res.data);
        setHighlightsText(
          Array.isArray(res.data.highlights) ? res.data.highlights.join("\n") : ""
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
        highlights: highlightsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const res = await adminFetch<{ data: AboutDTO }>("/api/admin/cms/about", {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      setForm(res.data);
      setStatus({ type: "success", text: "About page content saved." });
    } catch (err) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to save About page.",
      });
    } finally {
      setSaving(false);
    }
  }

  if (!form) return <div className="p-6 text-sm text-[#64748B]">Loading About editor...</div>;

  return (
    <div>
      <AdminPageHeader
        title="About Page Manager"
        description="Edit biography, professional summary, technical journey, philosophy, current role, and highlights."
      />
      <AdminStatusBanner status={status} />

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-card space-y-5"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelCls}>Page Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Subtitle / Designation</label>
            <input
              type="text"
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Professional Summary</label>
          <textarea
            rows={2}
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Biography</label>
          <textarea
            rows={5}
            value={form.biography}
            onChange={(e) => setForm({ ...form, biography: e.target.value })}
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Technical Journey</label>
          <textarea
            rows={3}
            value={form.technicalJourney}
            onChange={(e) => setForm({ ...form, technicalJourney: e.target.value })}
            className={inputCls}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelCls}>Software Development Philosophy</label>
            <textarea
              rows={3}
              value={form.developmentPhilosophy}
              onChange={(e) => setForm({ ...form, developmentPhilosophy: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Problem-Solving Approach</label>
            <textarea
              rows={3}
              value={form.problemSolvingApproach}
              onChange={(e) => setForm({ ...form, problemSolvingApproach: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelCls}>Current Role Title</label>
            <input
              type="text"
              value={form.currentRoleTitle}
              onChange={(e) => setForm({ ...form, currentRoleTitle: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Current Organization</label>
            <input
              type="text"
              value={form.currentRoleOrg}
              onChange={(e) => setForm({ ...form, currentRoleOrg: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Current Role Summary</label>
          <textarea
            rows={2}
            value={form.currentRoleSummary}
            onChange={(e) => setForm({ ...form, currentRoleSummary: e.target.value })}
            className={inputCls}
          />
        </div>

        <AdminUploadField
          label="Profile / Brand Image"
          value={form.profileImageUrl}
          onChange={(v) => setForm({ ...form, profileImageUrl: v })}
          category="profile"
        />

        <div>
          <label className={labelCls}>Key Highlights (one per line)</label>
          <textarea
            rows={5}
            value={highlightsText}
            onChange={(e) => setHighlightsText(e.target.value)}
            className={inputCls}
          />
        </div>

        <button type="submit" disabled={saving} className={primaryBtnCls}>
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save About Content"}</span>
        </button>
      </form>
    </div>
  );
}
