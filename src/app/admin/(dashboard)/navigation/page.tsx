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

interface NavItem {
  id: string;
  label: string;
  href: string;
  location: "header" | "footer";
  isExternal: boolean;
  isPublished: boolean;
  sortOrder: number;
}

export default function AdminNavigationPage() {
  const [items, setItems] = useState<NavItem[]>([]);
  const [form, setForm] = useState({
    label: "",
    href: "",
    location: "header" as "header" | "footer",
    isExternal: false,
    sortOrder: 11,
  });
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function load() {
    const res = await adminFetch<{ data: NavItem[] }>("/api/admin/cms/navigation");
    setItems(res.data);
  }

  useEffect(() => {
    load().catch((err) => setStatus({ type: "error", text: err.message }));
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    await adminFetch("/api/admin/cms/navigation", {
      method: "POST",
      body: JSON.stringify({ ...form, isPublished: true }),
    });
    setForm({ label: "", href: "", location: "header", isExternal: false, sortOrder: 11 });
    setStatus({ type: "success", text: "Navigation item added." });
    await load();
  }

  async function updateNav(item: NavItem, patch: Partial<NavItem>) {
    await adminFetch(`/api/admin/cms/navigation/${item.id}`, {
      method: "PATCH",
      body: JSON.stringify({ ...item, ...patch }),
    });
    setStatus({ type: "success", text: "Navigation updated." });
    await load();
  }

  async function removeNav(id: string) {
    if (!confirm("Delete this navigation item?")) return;
    await adminFetch(`/api/admin/cms/navigation/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Navigation Manager"
        description="Edit header and footer menu labels, URLs, order, and visibility."
      />
      <AdminStatusBanner status={status} />

      <form
        onSubmit={handleAdd}
        className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card grid grid-cols-1 sm:grid-cols-5 gap-4 items-end"
      >
        <div>
          <label className={labelCls}>Label</label>
          <input
            type="text"
            required
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>URL / Path</label>
          <input
            type="text"
            required
            value={form.href}
            onChange={(e) => setForm({ ...form, href: e.target.value })}
            placeholder="/services"
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Location</label>
          <select
            value={form.location}
            onChange={(e) =>
              setForm({
                ...form,
                location: e.target.value === "footer" ? "footer" : "header",
              })
            }
            className={inputCls}
          >
            <option value="header">Header</option>
            <option value="footer">Footer</option>
          </select>
        </div>
        <div>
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
        <button type="submit" className={primaryBtnCls}>
          <Plus className="w-4 h-4" />
          <span>Add Link</span>
        </button>
      </form>

      {(["header", "footer"] as const).map((loc) => (
        <div
          key={loc}
          className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-card"
        >
          <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-[#E2E8F0] font-display font-bold text-sm uppercase tracking-wider text-[#0B1F3A]">
            {loc} Navigation
          </div>
          <div className="divide-y divide-[#E2E8F0]">
            {items
              .filter((i) => i.location === loc)
              .map((item) => (
                <div
                  key={item.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
                    <input
                      type="text"
                      defaultValue={item.label}
                      onBlur={(e) => updateNav(item, { label: e.target.value })}
                      className={inputCls}
                    />
                    <input
                      type="text"
                      defaultValue={item.href}
                      onBlur={(e) => updateNav(item, { href: e.target.value })}
                      className={inputCls}
                    />
                    <input
                      type="number"
                      defaultValue={item.sortOrder}
                      onBlur={(e) =>
                        updateNav(item, { sortOrder: Number(e.target.value) || 0 })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateNav(item, { isPublished: !item.isPublished })}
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
                      onClick={() => removeNav(item.id)}
                      className="p-2 rounded-lg border border-[#E2E8F0] text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
