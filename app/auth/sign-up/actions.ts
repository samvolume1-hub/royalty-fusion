"use server";
import { getAuth } from "@/lib/auth/server";
import { redirect } from "next/navigation";
export async function enrollAdmin(_previous: { error: string } | null, formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const name = String(formData.get("name") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const allowed = (process.env.FUSION_ADMIN_EMAILS ?? "").split(",").map((value) => value.trim().toLowerCase()).filter(Boolean);
  if (!allowed.includes(email)) return { error: "This email address is not on the Fusion administrator allowlist." };
  if (password.length < 12) return { error: "Use a password with at least 12 characters." };
  const { error } = await getAuth().signUp.email({ email, name, password });
  if (error) return { error: error.message || "Unable to create the administrator account." };
  redirect("/admin");
}
