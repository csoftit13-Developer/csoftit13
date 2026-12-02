"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Upload } from "lucide-react";
import { uploadAdminFile } from "@/lib/admin-client";

export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E2E8F0]">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-[#0B1F3A]">
          {title}
        </h1>
        <p className="text-sm text-[#64748B] mt-1">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}

export function AdminStatusBanner({
  status,
}: {
  status: { type: "success" | "error"; text: string } | null;
}) {
  if (!status) return null;
  return (
    <div
      role="alert"
      className={`mb-5 flex items-start gap-2.5 p-4 rounded-xl border text-sm ${
        status.type === "success"
          ? "bg-[#EFF6FF] border-[#BFDBFE] text-[#0B1F3A]"
          : "bg-red-50 border-red-200 text-red-900"
      }`}
    >
      {status.type === "success" ? (
        <CheckCircle2 className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
      ) : (
        <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
      )}
      <span>{status.text}</span>
    </div>
  );
}

export function AdminUploadField({
  label,
  value,
  onChange,
  category = "general",
  accept = "image/png,image/jpeg,image/webp",
  hint,
}: {
  label: string;
  value: string;
  onChange: (newUrl: string) => void;
  category?: string;
  accept?: string;
  hint?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const res = await uploadAdminFile(file, category);
      onChange(res.media.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-[#0B1F3A]">{label}</label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/assets/... or upload a file"
          className="flex-1 px-3.5 py-2 rounded-xl border border-[#E2E8F0] bg-white text-sm text-[#0B1F3A]"
        />
        <label className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-[#2563EB] text-xs font-semibold cursor-pointer shrink-0">
          <Upload className="w-4 h-4" />
          <span>{uploading ? "Uploading..." : "Upload File"}</span>
          <input
            type="file"
            accept={accept}
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>
      {hint && <p className="text-xs text-[#64748B]">{hint}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
      {value && !value.endsWith(".pdf") && (
        <div className="mt-2 p-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] inline-block">
          <img
            src={value}
            alt={label}
            className="h-16 w-auto object-contain rounded-lg"
          />
        </div>
      )}
    </div>
  );
}

export const inputCls =
  "w-full px-3.5 py-2 rounded-xl border border-[#E2E8F0] bg-white text-sm text-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]";
export const labelCls = "block text-sm font-semibold text-[#0B1F3A] mb-1";
export const primaryBtnCls =
  "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-colors";
export const secondaryBtnCls =
  "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563EB] text-[#0B1F3A] text-sm font-semibold transition-colors";
