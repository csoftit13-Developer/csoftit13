"use client";

import { useEffect, useState } from "react";
import { DatabaseBackup, Download, ShieldAlert } from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import { AdminPageHeader } from "@/components/admin/AdminUiPrimitives";

export default function AdminBackupPage() {
  const [counts, setCounts] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    adminFetch<{ counts: Record<string, number> }>("/api/admin/backup", {
      method: "POST",
    })
      .then((res) => setCounts(res.counts))
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Database Backup & Restore"
        description="Export a complete authenticated CMS snapshot or run PostgreSQL pg_dump backups safely."
      />

      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-card space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
              <DatabaseBackup className="w-5 h-5 text-[#2563EB]" />
              <span>Export CMS JSON Snapshot</span>
            </h2>
            <p className="text-sm text-[#64748B]">
              Downloads all website content, settings, services, portfolio, experience, skills, education, certificates, enquiries, and SEO records. Requires active Master Admin authentication.
            </p>
          </div>
          <a
            href="/api/admin/backup"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download Snapshot (.json)</span>
          </a>
        </div>

        {counts && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-2">
            {Object.entries(counts).map(([k, v]) => (
              <div
                key={k}
                className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3 text-center"
              >
                <p className="font-display text-xl font-bold text-[#0B1F3A]">{v}</p>
                <p className="text-xs capitalize text-[#64748B]">{k}</p>
              </div>
            ))}
          </div>
        )}

        <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-4 flex items-start gap-3 text-xs text-[#0B1F3A]">
          <ShieldAlert className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">Security &amp; Restore Guidance</p>
            <p>
              Backup files are never stored inside <code>public/</code> and cannot be accessed publicly. For full PostgreSQL binary backups, run{" "}
              <code>pg_dump</code> on your server or <code>npm run db:backup</code> from the private project CLI.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
