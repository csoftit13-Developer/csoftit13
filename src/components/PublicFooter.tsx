import Link from "next/link";
import { Mail, Linkedin, ArrowUpRight } from "lucide-react";
import { sanitizeSafeUrl } from "@/lib/url";

export interface FooterProps {
  brandName: string;
  logoUrl: string;
  taglineSecondary: string;
  footerDescription: string;
  contactEmail: string;
  linkedinUrl: string;
  copyrightText: string;
  footerNav: { id: string; label: string; href: string; isExternal: boolean }[];
  featuredServices: { id: string; slug: string; title: string }[];
  socialLinks: { id: string; platform: string; label: string; url: string }[];
}

export function PublicFooter(props: FooterProps) {
  return (
    <footer className="bg-[#F4F7FA] border-t border-[#E2E8F0] text-[#0B1F3A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <img
                src={props.logoUrl || "/assets/logos/logo-primary-horizontal.svg"}
                alt={props.brandName}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-xs font-bold tracking-widest uppercase text-[#2563EB]">
              {props.taglineSecondary || "Design. Develop. Manage. Grow."}
            </p>
            <p className="text-sm text-[#64748B] leading-relaxed">
              {props.footerDescription}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1F3A]">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {props.footerNav.map((item) => {
                const href = sanitizeSafeUrl(item.href, "/");
                return (
                  <li key={item.id}>
                    {item.isExternal ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#64748B] hover:text-[#2563EB] transition-colors inline-flex items-center gap-1"
                      >
                        {item.label}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link
                        href={href}
                        className="text-[#64748B] hover:text-[#2563EB] transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1F3A]">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {props.featuredServices.slice(0, 6).map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="text-[#64748B] hover:text-[#2563EB] transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-[#2563EB] font-semibold hover:underline"
                >
                  View all services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1F3A]">
              Connect
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${props.contactEmail}`}
                className="flex items-start gap-2.5 text-[#64748B] hover:text-[#2563EB] transition-colors break-all"
              >
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#2563EB]" />
                <span>{props.contactEmail}</span>
              </a>
              <a
                href={sanitizeSafeUrl(props.linkedinUrl, "https://www.linkedin.com/in/balwantkaursundarani/")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#64748B] hover:text-[#2563EB] transition-colors"
              >
                <Linkedin className="w-4 h-4 shrink-0 text-[#2563EB]" />
                <span>LinkedIn Profile</span>
              </a>
              {props.socialLinks
                .filter(
                  (s) =>
                    s.platform.toLowerCase() !== "linkedin" &&
                    s.platform.toLowerCase() !== "email"
                )
                .map((s) => (
                  <a
                    key={s.id}
                    href={sanitizeSafeUrl(s.url, "#")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#64748B] hover:text-[#2563EB] transition-colors"
                  >
                    <span>{s.label}</span>
                  </a>
                ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>{props.copyrightText}</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#2563EB]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#2563EB]">
              Terms of Use
            </Link>
            <Link href="/contact" className="hover:text-[#2563EB]">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
