import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { isFusionAdmin } from "@/lib/admin";
import { moderateMusicComment } from "@/lib/music-moderation";

export const dynamic = "force-dynamic";
function cleanText(value: unknown, max: number) {
  return String(value ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}
function visitorHash(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const address = forwarded || request.headers.get("x-real-ip") || "unknown";
  const salt = process.env.MODERATION_HASH_SECRET || process.env.DATABASE_URL || "fusion-rate-limit";
  return createHash("sha256").update(salt + ":" + address).digest("hex");
}
export async function GET(request: NextRequest) {
  const videoId = cleanText(request.nextUrl.searchParams.get("video_id"), 32);
  const queue = request.nextUrl.searchParams.get("queue") === "1";
  if (queue && !(await isFusionAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const sql = getSql();
    if (queue) {
      const rows = await sql`
        SELECT id, video_id, display_name, body, moderation_category, created_at
        FROM fusion_music_comments WHERE status = 'pending' ORDER BY created_at ASC LIMIT 100
      `;
      return NextResponse.json({ comments: rows });
    }
    if (!/^[a-zA-Z0-9_-]{6,32}$/.test(videoId)) return NextResponse.json({ comments: [] });
    const rows = await sql`
      SELECT id, display_name, body, created_at
      FROM fusion_music_comments
      WHERE status = 'approved' AND video_id = ${videoId}
      ORDER BY created_at DESC LIMIT 100
    `;
    return NextResponse.json({ comments: rows });
  } catch (error) {
    console.error("Unable to load Fusion music comments:", error);
    return NextResponse.json({ error: "Comments are temporarily unavailable." }, { status: 503 });
  }
}
export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try { body = await request.json() as Record<string, unknown>; }
  catch { return NextResponse.json({ error: "Invalid comment submission." }, { status: 400 }); }
  const displayName = cleanText(body.display_name, 40);
  const comment = cleanText(body.body, 1000);
  const videoId = cleanText(body.video_id, 32);
  if (!displayName || !comment || !/^[a-zA-Z0-9_-]{6,32}$/.test(videoId)) return NextResponse.json({ error: "Add your display name and a comment for the selected video." }, { status: 400 });
  if (comment.length < 2) return NextResponse.json({ error: "Please write a little more before posting." }, { status: 400 });
  const moderation = moderateMusicComment(displayName + " " + comment);
  try {
    const sql = getSql();
    const rate = await sql`
      INSERT INTO fusion_music_rate_limits (visitor_hash, window_started, submission_count, updated_at)
      VALUES (${visitorHash(request)}, now(), 1, now())
      ON CONFLICT (visitor_hash) DO UPDATE SET
        window_started = CASE WHEN fusion_music_rate_limits.window_started < now() - interval '10 minutes' THEN now() ELSE fusion_music_rate_limits.window_started END,
        submission_count = CASE WHEN fusion_music_rate_limits.window_started < now() - interval '10 minutes' THEN 1 ELSE fusion_music_rate_limits.submission_count + 1 END,
        updated_at = now()
      RETURNING submission_count
    `;
    if (Number(rate[0]?.submission_count ?? 0) > 5) return NextResponse.json({ error: "You have posted several comments recently. Please wait a few minutes and try again." }, { status: 429 });
    if (moderation.action === "BLOCK") return NextResponse.json({ error: moderation.message, status: "blocked" }, { status: 422 });
    const status = moderation.action === "REVIEW" ? "pending" : "approved";
    await sql`
      INSERT INTO fusion_music_comments (video_id, display_name, body, status, moderation_category)
      VALUES (${videoId}, ${displayName}, ${comment}, ${status}, ${moderation.category})
    `;
    return NextResponse.json({
      status: moderation.action === "REVIEW" ? "pending" : "approved",
      message: moderation.action === "REVIEW" ? "Your comment has been held for a moderator to review. It is not visible publicly." : "Your comment has been published."
    }, { status: 201 });
  } catch (error) {
    console.error("Unable to save Fusion music comment:", error);
    return NextResponse.json({ error: "Comments are temporarily unavailable. Please try again later." }, { status: 503 });
  }
}
