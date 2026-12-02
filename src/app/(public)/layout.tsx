import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import {
  getNavigationItems,
  getServicesData,
  getSocialLinks,
  getWebsiteSettings,
} from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, headerNav, footerNav, services, socialLinks] =
    await Promise.all([
      getWebsiteSettings().catch(() => null),
      getNavigationItems("header").catch(() => []),
      getNavigationItems("footer").catch(() => []),
      getServicesData().catch(() => []),
      getSocialLinks().catch(() => []),
    ]);

  const brandName = settings?.brandName || "CSoft IT Solutions";
  const logoUrl = settings?.logoUrl || "/assets/logos/logo-header.svg";

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
      <PublicHeader
        brandName={brandName}
        logoUrl={logoUrl}
        navItems={headerNav}
      />
      <main className="flex-1">{children}</main>
      <PublicFooter
        brandName={brandName}
        logoUrl={settings?.logoUrl || "/assets/logos/logo-primary-horizontal.svg"}
        taglineSecondary={settings?.taglineSecondary || "Design. Develop. Manage. Grow."}
        footerDescription={
          settings?.footerDescription ||
          "Personal technology and digital solutions brand of Balwant Kaur Sundarani."
        }
        contactEmail={
          settings?.contactEmail || "balwantkaur.sundarani@gsfcuniversity.ac.in"
        }
        linkedinUrl={
          settings?.linkedinUrl || "https://www.linkedin.com/in/balwantkaursundarani/"
        }
        copyrightText={
          settings?.copyrightText ||
          `© ${new Date().getFullYear()} CSoft IT Solutions — Balwant Kaur Sundarani.`
        }
        footerNav={footerNav}
        featuredServices={services}
        socialLinks={socialLinks}
      />
    </div>
  );
}
