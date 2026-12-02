import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedAdmin } from "@/lib/auth";

function csvEscape(value: string): string {
  const safe = value.replace(/"/g, '""');
  return `"${safe}"`;
}

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const enquiries = await prisma.contactEnquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  const header = [
    "ID",
    "Date",
    "Name",
    "Email",
    "Phone",
    "Service Interested",
    "Subject",
    "Message",
    "Status",
    "Admin Notes",
  ].join(",");

  const rows = enquiries.map((e) =>
    [
      csvEscape(e.id),
      csvEscape(e.createdAt.toISOString()),
      csvEscape(e.name),
      csvEscape(e.email),
      csvEscape(e.phone),
      csvEscape(e.serviceInterested),
      csvEscape(e.subject),
      csvEscape(e.message),
      csvEscape(e.status),
      csvEscape(e.adminNotes),
    ].join(",")
  );

  const csv = [header, ...rows].join("\r\n");
  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="csoft-enquiries.csv"',
      "Cache-Control": "no-store",
    },
  });
}
