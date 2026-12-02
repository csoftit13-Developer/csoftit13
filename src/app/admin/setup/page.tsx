import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminSetupForm } from "@/components/admin/AdminSetupForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Initial Master Admin Setup | CSoft IT Solutions",
  robots: { index: false, follow: false },
};

export default async function AdminSetupPage() {
  const count = await prisma.masterAdmin.count();
  if (count > 0) {
    redirect("/admin/login");
  }

  return <AdminSetupForm />;
}
