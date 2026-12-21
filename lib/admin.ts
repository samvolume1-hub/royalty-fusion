"use server";

import { getAuth } from "@/lib/auth/server";

export async function isFusionAdmin() {
  const { data: session } = await getAuth().getSession();
  const email = session?.user?.email?.toLowerCase();
  if (!email) return false;
  const allowed = (process.env.FUSION_ADMIN_EMAILS ?? "")
    .split(",").map((value) => value.trim().toLowerCase()).filter(Boolean);
  return allowed.includes(email);
}
