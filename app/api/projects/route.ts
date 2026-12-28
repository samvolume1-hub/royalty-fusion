import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const sql = getSql();
    const projects = await sql`
      SELECT id, slug, name, description, url, category, sort_order, card_theme, logo_url, carousel_images
      FROM portfolio_projects
      WHERE is_active = true
      ORDER BY sort_order ASC, created_at ASC
    `;
    return NextResponse.json({ projects });
  } catch (error) {
    console.error("Unable to load Fusion projects:", error);
    return NextResponse.json(
      { error: "The portfolio is temporarily unavailable. Please try again shortly." },
      { status: 503 }
    );
  }
}
