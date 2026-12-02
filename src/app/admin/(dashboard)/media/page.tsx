"use client";

import { useEffect, useState } from "react";
import { Copy, Search, Trash2, Upload } from "lucide-react";
import { adminFetch, uploadAdminFile } from "@/lib/admin-client";
import {
  AdminPageHeader,
  AdminStatusBanner,
  inputCls,
} from "@/components/admin/AdminUiPrimitives";

interface MediaDTO {
  id: string;
  filename: string;
  originalName: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  category: string;
  altText: string;
  title: string;
  createdAt: string;
}

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaDTO[]>([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [uploadCat, setUploadCat] = useState("projects");
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function load() {
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (search.trim()) params.set("q", search.trim());
    const res = await adminFetch<{ items: MediaDTO[] }>(
      `/api/admin/media?${params.toString()}`
    );
    setItems(res.items);
  }

  useEffect(() => {
    load().catch((err) => setStatus({ type: "error", text: err.message }));
  }, [category]);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setStatus(null);
    try {
      await uploadAdminFile(file, uploadCat);
      setStatus({ type: "success", text: `Uploaded ${file.name} securely.` });
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Upload failed" });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleRename(item: MediaDTO, title: string, altText: string) {
    await adminFetch(`/api/admin/media/${item.id}`, {
      method: "PATCH",
      body: JSON.stringify({ title, altText, category: item.category }),
    });
    setStatus({ type: "success", text: "Media metadata updated." });
    await load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this uploaded file permanently?")) return;
    await adminFetch(`/api/admin/media/${id}`, { method: "DELETE" });
    setStatus({ type: "success", text: "Media file deleted." });
    await load();
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Media Library"
        description="Upload, preview, rename, categorize, and manage images and PDF certificates (max 5 MB, PNG/JPEG/WebP/PDF)."
        actions={
          <div className="flex items-center gap-2">
            <select
              value={uploadCat}
              onChange={(e) => setUploadCat(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#E2E8F0] bg-white text-xs font-semibold"
            >
              {["projects", "certificates", "logos", "illustrations", "general"].map(
                (c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                )
              )}
            </select>
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>{uploading ? "Uploading..." : "Upload File"}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,application/pdf"
                onChange={handleUpload}
                className="hidden"
              />
            </label>
          </div>
        }
      />
      <AdminStatusBanner status={status} />

      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="flex flex-wrap gap-2">
          {["all", "projects", "certificates", "logos", "illustrations", "general"].map(
            (c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border capitalize ${
                  category === c
                    ? "bg-[#2563EB] text-white border-[#2563EB]"
                    : "bg-white text-[#0B1F3A] border-[#E2E8F0]"
                }`}
              >
                {c}
              </button>
            )
          )}
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && load()}
              placeholder="Search media..."
              className={`${inputCls} pl-9`}
            />
          </div>
          <button
            type="button"
            onClick={load}
            className="px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs font-semibold"
          >
            Search
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-10 text-center text-sm text-[#64748B]">
          No uploaded files in this view yet. Built-in SVG/PNG branding assets live in{" "}
          <code>/public/assets/</code>, and any files you upload here are saved securely in{" "}
          <code>storage/uploads</code>.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-card flex flex-col justify-between"
            >
              <div className="aspect-[16/10] bg-[#F4F7FA] border-b border-[#E2E8F0] flex items-center justify-center overflow-hidden p-2">
                {item.mimeType === "application/pdf" ? (
                  <span className="px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-[#2563EB] text-xs font-bold">
                    PDF Document
                  </span>
                ) : (
                  <img
                    src={item.url}
                    alt={item.altText || item.originalName}
                    className="max-h-full max-w-full object-contain"
                  />
                )}
              </div>
              <div className="p-4 space-y-2.5">
                <input
                  type="text"
                  defaultValue={item.title}
                  onBlur={(e) => handleRename(item, e.target.value, item.altText)}
                  className={inputCls}
                />
                <div className="flex items-center justify-between text-xs text-[#64748B]">
                  <span>{item.category}</span>
                  <span>{(item.sizeBytes / 1024).toFixed(1)} KB</span>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(item.url);
                      setStatus({ type: "success", text: `Copied URL: ${item.url}` });
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy URL</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 rounded-lg border border-[#E2E8F0] hover:bg-red-50 text-red-600"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
