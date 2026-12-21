"use server";
import { getAuth } from "@/lib/auth/server";
import { redirect } from "next/navigation";
export async function signInWithEmail(_previous: { error: string } | null, formData: FormData) {
  const { error } = await getAuth().signIn.email({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? "")
  });
  if (error) return { error: error.message || "Unable to sign in. Check your details." };
  redirect("/admin");
}
