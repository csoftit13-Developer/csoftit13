"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import {
  AdminPageHeader,
  AdminStatusBanner,
  inputCls,
  labelCls,
  primaryBtnCls,
} from "@/components/admin/AdminUiPrimitives";

interface SocialDTO {
  id: string;
  platform: string;
  label: string;
  url: string;
  iconName: string;
  isPublished: boolean;
  sortOrder: number;
}

export default function AdminSocialPage() {
  const [items, setItems] = useState<SocialDTO[]>([]);
  const [form, setForm] = useState({
    platform: "",
    label: "",
    url: "",
    iconName: "Link2",
    sortOrder: 1,
  });
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function load() {
    const res = await adminFetch<{ data: SocialDTO[] }>("/api/admin/cms/social");
    setItems(res.data);
  }

  useEffect(() => {
    load().catch((err) => setStatus({ type: "error", text: err.message }));
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    await adminFetch("/api/admin/cms/social", {
      method: "POST",
      body: JSON.stringify({ ...form, isPublished: true }),
    });
    setForm({ platform: "", label: "", url: "", iconName: "Link2", sortOrder: items.length + 1 });
    setStatus({ type: "success", text: "Social link added." });
    await load();
  }

  async function toggle(item: SocialDTO) {
    await adminFetch(`/api/admin/cms/social/${item.id}`, {
      method: "PATCH",
      body: JSON.stringify({ ...item, isPublished: !item.isPublished }),
    });
    await load();
  }

  async function remove(id: string) {
    await adminFetch(`/api/admin/cms/social/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Social Links"
        description="Manage LinkedIn, email, GitHub, and other verified social links."
      />
      <AdminStatusBanner status={status} />

      <form
        onSubmit={handleAdd}
        className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card grid grid-cols-1 sm:grid-cols-4 gap-4 items-end"
      >
        <div>
          <label className={labelCls}>Platform</label>
          <input
            type="text"
            required
            value={form.platform}
            onChange={(e) => setForm({ ...form, platform: e.target.value })}
            placeholder="GitHub"
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Display Label</label>
          <input
            type="text"
            required
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>URL</label>
          <input
            type="url"
            required
            value={form.url}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
            className={inputCls}
          />
        </div>
        <button type="submit" className={primaryBtnCls}>
          <Plus className="w-4 h-4" />
          <span>Add Profile</span>
        </button>
      </form>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-[#E2E8F0] rounded-2xl p-4 shadow-card flex items-center justify-between gap-4"
          >
            <div>
              <p className="font-semibold text-sm text-[#0B1F3A]">
                {item.platform} — {item.label}
              </p>
              <p className="text-xs text-[#2563EB] break-all">{item.url}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggle(item)}
                className="p-2 rounded-lg border border-[#E2E8F0]"
              >
                {item.isPublished ? (
                  <EyeOff className="w-4 h-4 text-[#64748B]" />
                ) : (
                  <Eye className="w-4 h-4 text-[#2563EB]" />
                )}
              </button>
              <button
                type="button"
                onClick={() => remove(item.id)}
                className="p-2 rounded-lg border border-[#E2E8F0] text-red-600"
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
