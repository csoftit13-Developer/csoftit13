import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Master Admin CMS | CSoft IT Solutions",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adminCount = await prisma.masterAdmin.count();
  if (adminCount === 0) {
    redirect("/admin/setup");
  }

  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  return (
    <AdminShell adminName={admin.displayName} adminEmail={admin.email}>
      {children}
    </AdminShell>
  );
}
