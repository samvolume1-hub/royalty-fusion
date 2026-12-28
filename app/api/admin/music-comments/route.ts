import { NextRequest, NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { isFusionAdmin } from "@/lib/admin";
import { getAuth } from "@/lib/auth/server";
import { hasTrustedOrigin } from "@/lib/security";
export const dynamic = "force-dynamic";
export async function GET() {
  if (!(await isFusionAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const sql = getSql();
    const comments = await sql`
      SELECT id, video_id, display_name, body, moderation_category, created_at
      FROM fusion_music_comments WHERE status = 'pending' ORDER BY created_at ASC LIMIT 100
    `;
    return NextResponse.json({ comments });
  } catch (error) {
    console.error("Unable to load moderation queue:", error);
    return NextResponse.json({ error: "The moderation queue is unavailable." }, { status: 503 });
  }
}
export async function PATCH(request: NextRequest) {
  if (!hasTrustedOrigin(request.headers.get("origin"), request.url)) return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: { "Cache-Control": "no-store" } });
  if (!(await isFusionAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  let body: { id?: string; decision?: string };
  try { body = await request.json() as { id?: string; decision?: string }; }
  catch { return NextResponse.json({ error: "Invalid moderation action." }, { status: 400 }); }
  const id = String(body.id ?? "");
  const decision = body.decision;
  if (!id || (decision !== "approve" && decision !== "reject")) return NextResponse.json({ error: "Choose approve or reject for a valid comment." }, { status: 400 });
  try {
    const { data: session } = await getAuth().getSession();
    const moderator = session?.user?.email?.toLowerCase() ?? "authorised-admin";
    const sql = getSql();
    const rows = await sql`
      UPDATE fusion_music_comments
      SET status = ${decision === "approve" ? "approved" : "rejected"}, reviewed_at = now(), reviewed_by = ${moderator}
      WHERE id = ${id} AND status = 'pending' RETURNING id
    `;
    if (!rows.length) return NextResponse.json({ error: "This comment is no longer awaiting review." }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Unable to apply moderation action:", error);
    return NextResponse.json({ error: "The moderation action could not be saved." }, { status: 503 });
  }
}
