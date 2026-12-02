import { getWebsiteSettings } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Privacy Policy | CSoft IT Solutions",
};

export default async function PrivacyPolicyPage() {
  const settings = await getWebsiteSettings();
  return (
    <div className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#2563EB]">
          Legal &amp; Privacy
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1F3A]">
          Privacy Policy
        </h1>
        <div className="bg-[#F4F7FA] border border-[#E2E8F0] rounded-2xl p-7 sm:p-9 text-[#0B1F3A] leading-relaxed whitespace-pre-line">
          {settings?.privacyPolicyText}
        </div>
      </div>
    </div>
  );
}
