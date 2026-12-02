import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getClientIp, hashIp, verifySameOrigin } from "@/lib/security";
import { contactEnquirySchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    if (!verifySameOrigin(req)) {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }

    const body = await req.json();
    const parsed = contactEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid form data." },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      phone,
      subject,
      serviceInterested,
      message,
      website,
      formStartedAt,
    } = parsed.data;

    // Honeypot check
    if (website && website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your enquiry has been received.",
      });
    }

    // Timing spam check (< 1.2s)
    if (formStartedAt && Date.now() - formStartedAt < 1200) {
      return NextResponse.json(
        { error: "Please take a moment before submitting the form." },
        { status: 400 }
      );
    }

    const ipHash = hashIp(getClientIp(req));
    const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000);
    const recentCount = await prisma.contactEnquiry.count({
      where: {
        ipHash,
        createdAt: { gte: fifteenMinutesAgo },
      },
    });

    if (recentCount >= 5) {
      return NextResponse.json(
        { error: "Too many enquiries sent recently. Please try again later." },
        { status: 429 }
      );
    }

    await prisma.contactEnquiry.create({
      data: {
        name,
        email,
        phone: phone || "",
        subject,
        serviceInterested: serviceInterested || "",
        message,
        status: "unread",
        ipHash,
      },
    });

    return NextResponse.json({
      ok: true,
      message:
        "Thank you for contacting CSoft IT Solutions. Your enquiry has been saved securely for review.",
    });
  } catch (err) {
    console.error("Contact submission error:", err);
    return NextResponse.json(
      { error: "Unable to process your enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
