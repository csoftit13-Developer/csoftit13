import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Master Admin Login | CSoft IT Solutions",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const count = await prisma.masterAdmin.count();
  if (count === 0) {
    redirect("/admin/setup");
  }
  const existing = await getAuthenticatedAdmin();
  if (existing) {
    redirect("/admin");
  }

  return <AdminLoginForm />;
}
