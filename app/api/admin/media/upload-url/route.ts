import { NextRequest, NextResponse } from "next/server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { isFusionAdmin } from "@/lib/admin";
import { getSql } from "@/lib/db";
import { hasTrustedOrigin } from "@/lib/security";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!hasTrustedOrigin(request.headers.get("origin"), request.url)) return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: { "Cache-Control": "no-store" } });
  if (!(await isFusionAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json();
  const projectId = String(body.projectId ?? "").trim();
  const contentType = String(body.contentType ?? "").trim();
  const size = Number(body.size ?? 0);
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(projectId)) return NextResponse.json({ error: "Invalid platform identifier." }, { status: 400 });
  if (contentType !== "image/webp" || !Number.isFinite(size) || size < 1 || size > 1_000_000) return NextResponse.json({ error: "Please use a WebP image under 1 MB." }, { status: 413 });

  const bucket = process.env.FUSION_MEDIA_BUCKET;
  const endpoint = process.env.AWS_ENDPOINT_URL_S3;
  const region = process.env.AWS_REGION;
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
  if (!bucket || !endpoint || !region || !accessKeyId || !secretAccessKey) return NextResponse.json({ error: "Media storage is not configured yet." }, { status: 503 });

  try {
    const sql = getSql();
    const projects = await sql`SELECT id FROM portfolio_projects WHERE id = ${projectId} LIMIT 1`;
    if (!projects.length) return NextResponse.json({ error: "Platform not found." }, { status: 404 });
    const key = "projects/" + projectId + "/" + crypto.randomUUID() + ".webp";
    const client = new S3Client({ region, endpoint, forcePathStyle: true, requestChecksumCalculation: "WHEN_REQUIRED", credentials: { accessKeyId, secretAccessKey } });
    const command = new PutObjectCommand({ Bucket: bucket, Key: key, ContentType: contentType, CacheControl: "public, max-age=31536000, immutable" });
    const uploadUrl = await getSignedUrl(client, command, { expiresIn: 120 });
    const publicUrl = endpoint.replace(/\/$/, "") + "/" + bucket + "/" + key;
    return NextResponse.json({ uploadUrl, publicUrl, key });
  } catch (error) {
    console.error("Unable to create Fusion media upload URL:", error);
    return NextResponse.json({ error: "Could not prepare this image upload." }, { status: 500 });
  }
}
