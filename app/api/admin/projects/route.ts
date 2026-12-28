import { NextRequest, NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { isFusionAdmin } from "@/lib/admin";
import { hasTrustedOrigin } from "@/lib/security";

export const dynamic = "force-dynamic";

function isHttpsUrl(value: string): boolean {
  try { return new URL(value).protocol === "https:"; } catch { return false; }
}

async function authorize() {
  return isFusionAdmin();
}

export async function GET() {
  if (!(await authorize())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const sql = getSql();
    const projects = await sql`
      SELECT id, slug, name, description, url, category, sort_order, is_active, card_theme, logo_url, carousel_images
      FROM portfolio_projects
      ORDER BY sort_order ASC, created_at ASC
    `;
    return NextResponse.json({ projects });
  } catch (error) {
    console.error("Unable to load admin projects:", error);
    return NextResponse.json({ error: "Unable to load projects." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  if (!hasTrustedOrigin(request.headers.get("origin"), request.url)) return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: { "Cache-Control": "no-store" } });
  if (!(await authorize())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json();
  const name = String(body.name ?? "").trim();
  const description = String(body.description ?? "").trim();
  const url = String(body.url ?? "").trim();
  const category = String(body.category ?? "Platform").trim();

  if (!name || !description || !url) {
    return NextResponse.json({ error: "Name, description and destination URL are required." }, { status: 400 });
  }
  if (name.length > 120 || description.length > 240 || category.length > 60 || !isHttpsUrl(url)) {
    return NextResponse.json({ error: "Use a secure HTTPS destination and keep platform details within the supported limits." }, { status: 400 });
  }
  try {
    const sql = getSql();
    const rows = await sql`
      WITH allocation_lock AS MATERIALIZED (
        SELECT pg_advisory_xact_lock(73120418)
      ),
      palette(theme, priority) AS (VALUES
        ('royal-plum', 1), ('forest-green', 2), ('midnight-blue', 3), ('warm-bronze', 4),
        ('ocean-teal', 5), ('royal-indigo', 6), ('burgundy', 7), ('slate-silver', 8),
        ('emerald', 9), ('copper', 10), ('deep-ocean', 11), ('aubergine', 12)
      ),
      ranked AS (
        SELECT palette.theme, palette.priority, COUNT(project.id)::int AS assigned_count
        FROM palette
        LEFT JOIN portfolio_projects project ON project.card_theme = palette.theme
        GROUP BY palette.theme, palette.priority
      ),
      chosen AS (
        SELECT theme FROM ranked ORDER BY assigned_count ASC, priority ASC LIMIT 1
      )
      INSERT INTO portfolio_projects (slug, name, description, url, category, sort_order, is_active, card_theme)
      SELECT
        lower(regexp_replace(trim(${name}), '[^a-zA-Z0-9]+', '-', 'g')) || '-' || substr(gen_random_uuid()::text, 1, 8),
        ${name}, ${description}, ${url}, ${category},
        COALESCE((SELECT MAX(sort_order) + 1 FROM portfolio_projects), 0), true, chosen.theme
      FROM allocation_lock CROSS JOIN chosen
      RETURNING id, slug, name, description, url, category, sort_order, is_active, card_theme, logo_url, carousel_images
    `;
    return NextResponse.json({ project: rows[0] }, { status: 201 });
  } catch (error) {
    console.error("Unable to create project:", error);
    return NextResponse.json({ error: "Could not create this project. Check the destination URL." }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest) {
  if (!hasTrustedOrigin(request.headers.get("origin"), request.url)) return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: { "Cache-Control": "no-store" } });
  if (!(await authorize())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json();
  const id = String(body.id ?? "");
  const name = String(body.name ?? "").trim();
  const description = String(body.description ?? "").trim();
  const url = String(body.url ?? "").trim();
  const category = String(body.category ?? "Platform").trim();
  const sortOrder = Number(body.sort_order);
  const isActive = Boolean(body.is_active);
  const logoUrl = body.logo_url == null ? null : String(body.logo_url);
  const carouselImages = Array.isArray(body.carousel_images) ? body.carousel_images : [];
  const allowedThemes = ["royal-plum", "forest-green", "midnight-blue", "warm-bronze", "ocean-teal", "royal-indigo", "burgundy", "slate-silver", "emerald", "copper", "deep-ocean", "aubergine"];
  if (body.card_theme != null && !allowedThemes.includes(String(body.card_theme))) {
    return NextResponse.json({ error: "Choose a supported platform colour." }, { status: 400 });
  }
  const cardTheme = body.card_theme == null ? null : String(body.card_theme);
  const invalidImage = carouselImages.some((image: unknown) => {
    if (typeof image !== "object" || image === null) return true;
    const item = image as { src?: unknown; alt?: unknown; title?: unknown; eyebrow?: unknown };
    return typeof item.src !== "string" || item.src.length > 1_000_000 || !isHttpsUrl(item.src)
      || typeof item.alt !== "string" || item.alt.length > 240
      || typeof item.title !== "string" || item.title.length > 120
      || typeof item.eyebrow !== "string" || item.eyebrow.length > 80;
  });
  if ((logoUrl && (logoUrl.length > 1_000_000 || !isHttpsUrl(logoUrl))) || carouselImages.length > 8 || invalidImage) {
    return NextResponse.json({ error: "Logo/image uploads exceed the supported limits (1 MB each, up to 8 carousel images)." }, { status: 413 });
  }

  if (!id || !name || !description || !url || !Number.isFinite(sortOrder)) {
    return NextResponse.json({ error: "All project fields are required." }, { status: 400 });
  }
  if (name.length > 120 || description.length > 240 || category.length > 60 || !isHttpsUrl(url)) {
    return NextResponse.json({ error: "Use a secure HTTPS destination and keep platform details within the supported limits." }, { status: 400 });
  }
  try {
    const sql = getSql();
    const rows = await sql`
      UPDATE portfolio_projects
      SET name = ${name}, description = ${description}, url = ${url},
          category = ${category}, sort_order = ${sortOrder}, is_active = ${isActive},
          card_theme = COALESCE(${cardTheme}, card_theme),
          logo_url = ${logoUrl}, carousel_images = ${JSON.stringify(carouselImages)}::jsonb,
          updated_at = now()
      WHERE id = ${id}
      RETURNING id, slug, name, description, url, category, sort_order, is_active, card_theme
    `;
    if (!rows.length) return NextResponse.json({ error: "Project not found." }, { status: 404 });
    return NextResponse.json({ project: rows[0] });
  } catch (error) {
    console.error("Unable to update project:", error);
    return NextResponse.json({ error: "Could not update this project." }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!hasTrustedOrigin(request.headers.get("origin"), request.url)) return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: { "Cache-Control": "no-store" } });
  if (!(await authorize())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = request.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Project ID is required." }, { status: 400 });
  try {
    const sql = getSql();
    await sql`DELETE FROM portfolio_projects WHERE id = ${id}`;
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Unable to delete project:", error);
    return NextResponse.json({ error: "Could not delete this project." }, { status: 400 });
  }
}
