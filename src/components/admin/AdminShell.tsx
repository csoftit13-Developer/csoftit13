"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  Briefcase,
  Cpu,
  DatabaseBackup,
  ExternalLink,
  FolderKanban,
  Globe,
  GraduationCap,
  Home,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  Link2,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Navigation,
  Search,
  Settings,
  Shield,
  ShieldCheck,
  Star,
  User,
  X,
} from "lucide-react";
import { adminFetch } from "@/lib/admin-client";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Website Settings", href: "/admin/settings", icon: Settings },
  { label: "Homepage", href: "/admin/homepage", icon: Home },
  { label: "About", href: "/admin/about", icon: User },
  { label: "Services", href: "/admin/services", icon: Layers },
  { label: "Portfolio", href: "/admin/portfolio", icon: FolderKanban },
  { label: "Featured Projects", href: "/admin/featured", icon: Star },
  { label: "Experience", href: "/admin/experience", icon: Briefcase },
  { label: "Skills", href: "/admin/skills", icon: Cpu },
  { label: "Education", href: "/admin/education", icon: GraduationCap },
  { label: "Certificates", href: "/admin/certificates", icon: Award },
  { label: "Website Mgmt", href: "/admin/website-management", icon: ShieldCheck },
  { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
  { label: "Contact Enquiries", href: "/admin/enquiries", icon: Mail },
  { label: "Media Library", href: "/admin/media", icon: ImageIcon },
  { label: "SEO", href: "/admin/seo", icon: Search },
  { label: "Navigation", href: "/admin/navigation", icon: Navigation },
  { label: "Social Links", href: "/admin/social", icon: Link2 },
  { label: "Security", href: "/admin/security", icon: Shield },
  { label: "Backup", href: "/admin/backup", icon: DatabaseBackup },
];

export function AdminShell({
  adminName,
  adminEmail,
  children,
}: {
  adminName: string;
  adminEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await adminFetch("/api/admin/logout", { method: "POST" });
    } catch {
      // Proceed to login even on transient error
    }
    router.push("/admin/login");
    router.refresh();
  }

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#E2E8F0]">
      <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
        <Link href="/admin" className="flex items-center gap-2.5">
          <img
            src="/assets/logos/logo-compact.svg"
            alt="CSoft IT"
            className="h-8 w-auto"
          />
          <span className="px-2 py-0.5 rounded-md bg-[#EFF6FF] text-[#2563EB] text-[10px] font-bold uppercase tracking-wider">
            CMS
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-[#64748B] hover:bg-[#F4F7FA]"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="CMS Sidebar">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? "bg-[#EFF6FF] text-[#2563EB] font-semibold"
                  : "text-[#0B1F3A] hover:bg-[#F4F7FA] hover:text-[#2563EB]"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-[#E2E8F0] space-y-2 bg-[#F8FAFC]">
        <div className="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0]">
          <p className="text-xs font-bold text-[#0B1F3A] truncate">{adminName}</p>
          <p className="text-[11px] text-[#64748B] truncate">{adminEmail}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#E2E8F0] hover:border-red-300 hover:bg-red-50 text-sm font-semibold text-[#0B1F3A] hover:text-red-700 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>{loggingOut ? "Signing out..." : "Logout"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B1F3A] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0B1F3A]/20 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10 shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A] hover:bg-[#F4F7FA]"
              aria-label="Open CMS menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-sm font-bold text-[#0B1F3A]">
              CSoft IT Solutions — Master Admin CMS
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] text-xs font-semibold transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>View Public Site</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
