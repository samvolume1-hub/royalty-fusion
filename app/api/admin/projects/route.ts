import { NextRequest, NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { isFusionAdmin } from "@/lib/admin";

export const dynamic = "force-dynamic";

async function authorize() {
  return isFusionAdmin();
}

export async function GET() {
  if (!(await authorize())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const sql = getSql();
    const projects = await sql`
      SELECT id, slug, name, description, url, category, sort_order, is_active, logo_url, carousel_images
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
  if (!(await authorize())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json();
  const name = String(body.name ?? "").trim();
  const description = String(body.description ?? "").trim();
  const url = String(body.url ?? "").trim();
  const category = String(body.category ?? "Platform").trim();

  if (!name || !description || !url) {
    return NextResponse.json({ error: "Name, description and destination URL are required." }, { status: 400 });
  }
  try {
    new URL(url);
    const sql = getSql();
    const rows = await sql`
      INSERT INTO portfolio_projects (slug, name, description, url, category, sort_order, is_active)
      VALUES (
        lower(regexp_replace(trim(${name}), '[^a-zA-Z0-9]+', '-', 'g')) || '-' || substr(gen_random_uuid()::text, 1, 8),
        ${name}, ${description}, ${url}, ${category},
        COALESCE((SELECT MAX(sort_order) + 1 FROM portfolio_projects), 0), true
      )
      RETURNING id, slug, name, description, url, category, sort_order, is_active, logo_url, carousel_images
    `;
    return NextResponse.json({ project: rows[0] }, { status: 201 });
  } catch (error) {
    console.error("Unable to create project:", error);
    return NextResponse.json({ error: "Could not create this project. Check the destination URL." }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest) {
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
  if ((logoUrl && logoUrl.length > 1_000_000) || carouselImages.length > 8 || carouselImages.some((image: unknown) => typeof image !== 'object' || image === null || typeof (image as {src?: unknown}).src !== 'string' || ((image as {src: string}).src.length > 1_000_000))) {
    return NextResponse.json({ error: "Logo/image uploads exceed the supported limits (1 MB each, up to 8 carousel images)." }, { status: 413 });
  }

  if (!id || !name || !description || !url || !Number.isFinite(sortOrder)) {
    return NextResponse.json({ error: "All project fields are required." }, { status: 400 });
  }
  try {
    new URL(url);
    const sql = getSql();
    const rows = await sql`
      UPDATE portfolio_projects
      SET name = ${name}, description = ${description}, url = ${url},
          category = ${category}, sort_order = ${sortOrder}, is_active = ${isActive},
          logo_url = ${logoUrl}, carousel_images = ${JSON.stringify(carouselImages)}::jsonb,
          updated_at = now()
      WHERE id = ${id}
      RETURNING id, slug, name, description, url, category, sort_order, is_active
    `;
    if (!rows.length) return NextResponse.json({ error: "Project not found." }, { status: 404 });
    return NextResponse.json({ project: rows[0] });
  } catch (error) {
    console.error("Unable to update project:", error);
    return NextResponse.json({ error: "Could not update this project." }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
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
