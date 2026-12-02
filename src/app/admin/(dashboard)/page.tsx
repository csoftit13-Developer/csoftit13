"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Award,
  FolderKanban,
  Image as ImageIcon,
  Layers,
  Mail,
  Plus,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import { AdminPageHeader, AdminStatusBanner } from "@/components/admin/AdminUiPrimitives";

interface DashboardData {
  stats: {
    publishedProjects: number;
    draftProjects: number;
    publishedServices: number;
    draftServices: number;
    totalEnquiries: number;
    unreadEnquiries: number;
    certificatesCount: number;
    mediaCount: number;
  };
  recentEnquiries: {
    id: string;
    name: string;
    email: string;
    subject: string;
    status: string;
    createdAt: string;
  }[];
  recentActivity: {
    id: string;
    action: string;
    entityType: string;
    details: string;
    createdAt: string;
  }[];
  websiteStatus: {
    brandName: string;
    activeTheme: string;
    updatedAt: string;
  };
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    adminFetch<DashboardData>("/api/admin/dashboard")
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  const cards = data
    ? [
        {
          label: "Published Projects",
          value: data.stats.publishedProjects,
          sub: `${data.stats.draftProjects} draft`,
          icon: FolderKanban,
          href: "/admin/portfolio",
        },
        {
          label: "Published Services",
          value: data.stats.publishedServices,
          sub: `${data.stats.draftServices} unpublished`,
          icon: Layers,
          href: "/admin/services",
        },
        {
          label: "Website Enquiries",
          value: data.stats.totalEnquiries,
          sub: `${data.stats.unreadEnquiries} unread`,
          icon: Mail,
          href: "/admin/enquiries",
        },
        {
          label: "Certificates & Media",
          value: data.stats.certificatesCount,
          sub: `${data.stats.mediaCount} uploaded files`,
          icon: Award,
          href: "/admin/certificates",
        },
      ]
    : [];

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="CMS Dashboard"
        description="Live overview of CSoft IT Solutions database content, enquiries, and publishing status."
        actions={
          <>
            <Link
              href="/admin/portfolio"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold"
            >
              <Plus className="w-4 h-4" />
              <span>Manage Projects</span>
            </Link>
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] text-[#0B1F3A] text-xs font-semibold hover:border-[#2563EB]"
            >
              <Mail className="w-4 h-4 text-[#2563EB]" />
              <span>Review Enquiries</span>
            </Link>
          </>
        }
      />

      {error && <AdminStatusBanner status={{ type: "error", text: error }} />}

      {!data ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-28 rounded-2xl bg-white border border-[#E2E8F0] animate-pulse"
            />
          ))}
        </div>
      ) : (
        <>
          {/* Real Database Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {cards.map((c) => {
              const Icon = c.icon;
              return (
                <Link
                  key={c.label}
                  href={c.href}
                  className="bg-white border border-[#E2E8F0] hover:border-[#2563EB]/40 rounded-2xl p-5 shadow-card transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#64748B]">
                      {c.label}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-extrabold text-[#0B1F3A]">
                      {c.value}
                    </p>
                    <p className="text-xs text-[#64748B] mt-0.5">{c.sub}</p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Publishing Status & Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#2563EB]" />
                <span>Website Publishing Status</span>
              </h2>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-[#E2E8F0]">
                  <dt className="text-[#64748B]">Brand Name</dt>
                  <dd className="font-semibold text-[#0B1F3A]">
                    {data.websiteStatus.brandName}
                  </dd>
                </div>
                <div className="flex justify-between py-2 border-b border-[#E2E8F0]">
                  <dt className="text-[#64748B]">Enforced Theme</dt>
                  <dd className="font-semibold text-[#2563EB] uppercase">
                    {data.websiteStatus.activeTheme} (Strict)
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-[#64748B]">Settings Updated</dt>
                  <dd className="font-medium text-[#0B1F3A]">
                    {data.websiteStatus.updatedAt
                      ? new Date(data.websiteStatus.updatedAt).toLocaleDateString()
                      : "Seeded"}
                  </dd>
                </div>
              </dl>
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <Link
                  href="/admin/homepage"
                  className="px-3.5 py-2.5 rounded-xl bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold text-center hover:bg-[#DBEAFE]"
                >
                  Edit Homepage
                </Link>
                <Link
                  href="/admin/certificates"
                  className="px-3.5 py-2.5 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0] text-[#0B1F3A] text-xs font-semibold text-center hover:border-[#2563EB]"
                >
                  Upload Certificate
                </Link>
                <Link
                  href="/admin/media"
                  className="px-3.5 py-2.5 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0] text-[#0B1F3A] text-xs font-semibold text-center hover:border-[#2563EB] inline-flex items-center justify-center gap-1"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  Media Library
                </Link>
                <Link
                  href="/admin/backup"
                  className="px-3.5 py-2.5 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0] text-[#0B1F3A] text-xs font-semibold text-center hover:border-[#2563EB]"
                >
                  Export Backup
                </Link>
              </div>
            </div>

            {/* Recent Enquiries */}
            <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
                  Recent Enquiries
                </h2>
                <Link
                  href="/admin/enquiries"
                  className="text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  View all →
                </Link>
              </div>
              {data.recentEnquiries.length === 0 ? (
                <p className="text-sm text-[#64748B] py-6 text-center bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                  No contact enquiries submitted yet.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] text-xs text-[#64748B]">
                        <th className="py-2 pr-3">Sender</th>
                        <th className="py-2 pr-3">Subject</th>
                        <th className="py-2 pr-3">Status</th>
                        <th className="py-2">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {data.recentEnquiries.map((e) => (
                        <tr key={e.id}>
                          <td className="py-2.5 pr-3">
                            <p className="font-semibold text-[#0B1F3A]">{e.name}</p>
                            <p className="text-xs text-[#64748B]">{e.email}</p>
                          </td>
                          <td className="py-2.5 pr-3 text-[#0B1F3A]">{e.subject}</td>
                          <td className="py-2.5 pr-3">
                            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB]">
                              {e.status}
                            </span>
                          </td>
                          <td className="py-2.5 text-xs text-[#64748B] whitespace-nowrap">
                            {new Date(e.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Recently Updated Content / Activity */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-card space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#2563EB]" />
              <span>Recent CMS &amp; Security Activity</span>
            </h2>
            {data.recentActivity.length === 0 ? (
              <p className="text-sm text-[#64748B]">No recorded admin actions yet.</p>
            ) : (
              <div className="divide-y divide-[#E2E8F0] text-sm">
                {data.recentActivity.map((log) => (
                  <div
                    key={log.id}
                    className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                  >
                    <div>
                      <span className="font-semibold text-[#2563EB] mr-2">
                        {log.action}
                      </span>
                      <span className="text-[#0B1F3A]">{log.details}</span>
                    </div>
                    <span className="text-xs text-[#64748B]">
                      {new Date(log.createdAt).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
