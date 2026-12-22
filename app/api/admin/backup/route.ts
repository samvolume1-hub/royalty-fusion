import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { isFusionAdmin } from "@/lib/admin";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isFusionAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }

  try {
    const sql = getSql();
    const [projects, settings] = await Promise.all([
      sql`
        SELECT id, slug, name, description, url, category, sort_order, is_active,
               card_theme, logo_url, carousel_images, created_at, updated_at
        FROM portfolio_projects
        ORDER BY sort_order ASC, created_at ASC
      `,
      sql`
        SELECT id, layout, updated_at
        FROM portfolio_settings
        WHERE id = 1
        LIMIT 1
      `
    ]);

    const exportedAt = new Date().toISOString();
    const backup = {
      format: "royalty-fusion-portfolio-backup",
      version: 1,
      exportedAt,
      note: "This backup preserves portfolio records, settings, and media URLs. Uploaded image files remain in the configured media storage.",
      projects,
      settings: settings[0] ?? { id: 1, layout: "grid", updated_at: null }
    };
    const date = exportedAt.slice(0, 10);
    return new NextResponse(JSON.stringify(backup, null, 2), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": `attachment; filename="royalty-fusion-backup-${date}.json"`,
        "Cache-Control": "no-store, private",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch (error) {
    console.error("Unable to export Royalty Fusion portfolio:", error);
    return NextResponse.json(
      { error: "Could not create the portfolio backup. Please try again." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
