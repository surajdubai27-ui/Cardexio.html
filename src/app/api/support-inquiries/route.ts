import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { supportInquiries } from "@/db/schema";
import { supportInquiryInputSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = supportInquiryInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "Please check your inputs.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(supportInquiries)
      .values({
        name: parsed.data.name,
        contact: parsed.data.contact,
        subject: parsed.data.subject,
        message: parsed.data.message,
        status: "new",
      })
      .returning({
        id: supportInquiries.id,
        createdAt: supportInquiries.createdAt,
      });

    return NextResponse.json(
      {
        ok: true,
        id: created.id,
        message:
          "Your inquiry has been saved securely for the CARDEXIO team. Once direct email or WhatsApp channels are configured, replies will be sent to your contact details.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Failed to store support inquiry:", err);
    return NextResponse.json(
      { error: "Unable to submit your inquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
