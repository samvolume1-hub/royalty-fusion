import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const sql = getSql();
    const rows = await sql`SELECT layout FROM portfolio_settings WHERE id = 1 LIMIT 1`;
    const layout = rows[0]?.layout;
    return NextResponse.json({ layout: layout === "list" || layout === "compact" ? layout : "grid" });
  } catch (error) {
    console.error("Fusion portfolio layout unavailable; using grid fallback:", error);
    return NextResponse.json({ layout: "grid", fallback: true });
  }
}
