import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const headers = {
  "Cache-Control": "no-store, max-age=0",
  "X-Content-Type-Options": "nosniff"
};

// Intentionally does not contact Neon: the gateway health check must remain
// available even while the database is recovering.
export async function GET() {
  return NextResponse.json({ status: "ok", service: "royalty-fusion" }, { status: 200, headers });
}

export async function HEAD() {
  return new NextResponse(null, { status: 204, headers });
}
