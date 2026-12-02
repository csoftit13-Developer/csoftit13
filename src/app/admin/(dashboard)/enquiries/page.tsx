"use client";

import { useEffect, useState } from "react";
import { Download, Search, Trash2, MailOpen, CheckCheck, Archive } from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import {
  AdminPageHeader,
  AdminStatusBanner,
  inputCls,
  secondaryBtnCls,
} from "@/components/admin/AdminUiPrimitives";

interface EnquiryDTO {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  serviceInterested: string;
  message: string;
  status: "unread" | "read" | "responded" | "archived";
  adminNotes: string;
  createdAt: string;
}

export default function AdminEnquiriesPage() {
  const [items, setItems] = useState<EnquiryDTO[]>([]);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<EnquiryDTO | null>(null);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function load() {
    const res = await adminFetch<{ data: EnquiryDTO[] }>("/api/admin/cms/enquiries");
    setItems(res.data);
  }

  useEffect(() => {
    load().catch((err) => setStatus({ type: "error", text: err.message }));
  }, []);

  async function updateEnquiry(
    id: string,
    patch: { status?: string; adminNotes?: string }
  ) {
    try {
      const res = await adminFetch<{ data: EnquiryDTO }>(
        `/api/admin/cms/enquiries/${id}`,
        {
          method: "PATCH",
          body: JSON.stringify(patch),
        }
      );
      setSelected(res.data);
      setStatus({ type: "success", text: "Enquiry updated." });
      await load();
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error ? err.message : "Error" });
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this enquiry permanently?")) return;
    await adminFetch(`/api/admin/cms/enquiries/${id}`, { method: "DELETE" });
    if (selected?.id === id) setSelected(null);
    setStatus({ type: "success", text: "Enquiry deleted." });
    await load();
  }

  const filtered = items.filter((e) => {
    if (filter !== "all" && e.status !== filter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      e.name.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.subject.toLowerCase().includes(q) ||
      e.message.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <AdminPageHeader
        title="Contact Enquiries"
        description="Review, categorize, add private notes, and export website contact submissions."
        actions={
          <a href="/api/admin/enquiries/export" className={secondaryBtnCls}>
            <Download className="w-4 h-4 text-[#2563EB]" />
            <span>Export CSV</span>
          </a>
        }
      />
      <AdminStatusBanner status={status} />

      <div className="mb-5 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="flex flex-wrap gap-2">
          {["all", "unread", "read", "responded", "archived"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border capitalize ${
                filter === st
                  ? "bg-[#2563EB] text-white border-[#2563EB]"
                  : "bg-white text-[#0B1F3A] border-[#E2E8F0]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search enquiries..."
            className={`${inputCls} pl-9`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-card">
          {filtered.length === 0 ? (
            <p className="p-8 text-center text-sm text-[#64748B]">
              No matching enquiries found.
            </p>
          ) : (
            <div className="divide-y divide-[#E2E8F0]">
              {filtered.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setSelected(e)}
                  className={`w-full text-left p-4 hover:bg-[#F8FAFC] transition-colors ${
                    selected?.id === e.id ? "bg-[#EFF6FF]" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#0B1F3A]">
                      {e.name}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#EFF6FF] text-[#2563EB] capitalize">
                      {e.status}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#2563EB] mt-0.5">
                    {e.subject}
                  </p>
                  <p className="text-xs text-[#64748B] mt-1 line-clamp-1">
                    {e.email} • {new Date(e.createdAt).toLocaleString()}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card">
          {!selected ? (
            <p className="text-sm text-[#64748B] py-12 text-center">
              Select an enquiry to view full details and manage status.
            </p>
          ) : (
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                    {selected.subject}
                  </h2>
                  <p className="text-sm text-[#64748B] mt-1">
                    From: <strong className="text-[#0B1F3A]">{selected.name}</strong> (
                    {selected.email})
                  </p>
                  {selected.phone && (
                    <p className="text-xs text-[#64748B]">Phone: {selected.phone}</p>
                  )}
                  {selected.serviceInterested && (
                    <p className="text-xs font-semibold text-[#2563EB] mt-1">
                      Service: {selected.serviceInterested}
                    </p>
                  )}
                </div>
                <span className="text-xs text-[#64748B]">
                  {new Date(selected.createdAt).toLocaleString()}
                </span>
              </div>

              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 text-sm text-[#0B1F3A] whitespace-pre-line">
                {selected.message}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => updateEnquiry(selected.id, { status: "unread" })}
                  className={secondaryBtnCls}
                >
                  Mark Unread
                </button>
                <button
                  type="button"
                  onClick={() => updateEnquiry(selected.id, { status: "read" })}
                  className={secondaryBtnCls}
                >
                  <MailOpen className="w-4 h-4 text-[#2563EB]" />
                  <span>Mark Read</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateEnquiry(selected.id, { status: "responded" })}
                  className={secondaryBtnCls}
                >
                  <CheckCheck className="w-4 h-4 text-[#2563EB]" />
                  <span>Mark Responded</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateEnquiry(selected.id, { status: "archived" })}
                  className={secondaryBtnCls}
                >
                  <Archive className="w-4 h-4 text-[#64748B]" />
                  <span>Archive</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(selected.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-red-200 bg-red-50 text-red-700 text-sm font-semibold"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
