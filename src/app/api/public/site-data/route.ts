import { NextResponse } from "next/server";
import { getPublicSiteData } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getPublicSiteData();
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Failed to fetch public site data:", err);
    return NextResponse.json(
      { error: "Unable to load CARDEXIO configuration right now." },
      { status: 500 }
    );
  }
}
