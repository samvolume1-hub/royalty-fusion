"use server";

import { auth } from "@/lib/auth/server";

export async function isFusionAdmin() {
  const { data: session } = await auth.getSession();
  const email = session?.user?.email?.toLowerCase();
  if (!email) return false;

  const allowed = (process.env.FUSION_ADMIN_EMAILS ?? "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);

  return allowed.includes(email);
}
