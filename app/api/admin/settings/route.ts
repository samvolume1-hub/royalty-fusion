import { NextRequest, NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { isFusionAdmin } from "@/lib/admin";
import { hasTrustedOrigin } from "@/lib/security";

export const dynamic = "force-dynamic";
const allowedLayouts = ["grid", "list", "compact"] as const;
type PortfolioLayout = (typeof allowedLayouts)[number];

export async function GET() {
  if (!(await isFusionAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const sql = getSql();
    const rows = await sql`SELECT layout FROM portfolio_settings WHERE id = 1 LIMIT 1`;
    return NextResponse.json({ layout: rows[0]?.layout ?? "grid" });
  } catch (error) {
    console.error("Unable to load portfolio settings:", error);
    return NextResponse.json({ error: "Unable to load portfolio settings." }, { status: 503 });
  }
}

export async function PATCH(request: NextRequest) {
  if (!hasTrustedOrigin(request.headers.get("origin"), request.url)) return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: { "Cache-Control": "no-store" } });
  if (!(await isFusionAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json();
  const layout = String(body.layout ?? "") as PortfolioLayout;
  if (!allowedLayouts.includes(layout)) {
    return NextResponse.json({ error: "Choose a supported portfolio layout." }, { status: 400 });
  }
  try {
    const sql = getSql();
    const rows = await sql`
      INSERT INTO portfolio_settings (id, layout, updated_at)
      VALUES (1, ${layout}, now())
      ON CONFLICT (id) DO UPDATE SET layout = EXCLUDED.layout, updated_at = now()
      RETURNING layout
    `;
    return NextResponse.json({ layout: rows[0].layout });
  } catch (error) {
    console.error("Unable to save portfolio settings:", error);
    return NextResponse.json({ error: "Could not save the portfolio layout." }, { status: 503 });
  }
}
