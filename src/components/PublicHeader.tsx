"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { sanitizeSafeUrl } from "@/lib/url";

export interface NavItemDTO {
  id: string;
  label: string;
  href: string;
  isExternal: boolean;
}

export function PublicHeader({
  brandName,
  logoUrl,
  navItems,
}: {
  brandName: string;
  logoUrl: string;
  navItems: NavItemDTO[];
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3 gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
            aria-label={`${brandName} Home`}
          >
            <img
              src={logoUrl || "/assets/logos/logo-header.svg"}
              alt={`${brandName} Logo`}
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const safeHref = sanitizeSafeUrl(item.href, "/");
              const isActive =
                safeHref === "/"
                  ? pathname === "/"
                  : pathname === safeHref || pathname.startsWith(`${safeHref}/`);

              if (item.isExternal) {
                return (
                  <a
                    key={item.id}
                    href={safeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-lg text-sm font-medium text-[#0B1F3A] hover:text-[#2563EB] hover:bg-[#EFF6FF] transition-colors"
                  >
                    {item.label}
                  </a>
                );
              }
              return (
                <Link
                  key={item.id}
                  href={safeHref}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#2563EB] bg-[#EFF6FF] font-semibold"
                      : "text-[#0B1F3A] hover:text-[#2563EB] hover:bg-[#F4F7FA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm transition-all"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="xl:hidden inline-flex items-center justify-center p-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#0B1F3A] hover:bg-[#F4F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-[#E2E8F0] bg-white">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5"
          >
            {navItems.map((item) => {
              const safeHref = sanitizeSafeUrl(item.href, "/");
              const isActive =
                safeHref === "/"
                  ? pathname === "/"
                  : pathname === safeHref || pathname.startsWith(`${safeHref}/`);

              if (item.isExternal) {
                return (
                  <a
                    key={item.id}
                    href={safeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#0B1F3A] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                  >
                    {item.label}
                  </a>
                );
              }
              return (
                <Link
                  key={item.id}
                  href={safeHref}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#EFF6FF] text-[#2563EB] font-semibold"
                      : "text-[#0B1F3A] hover:bg-[#F4F7FA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="sm:col-span-2 mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#2563EB] text-white text-sm font-semibold"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
