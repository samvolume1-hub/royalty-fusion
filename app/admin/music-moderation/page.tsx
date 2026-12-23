import { redirect } from "next/navigation";
import Link from "next/link";
import { isFusionAdmin } from "@/lib/admin";
import MusicModerationQueue from "./queue";
export const dynamic = "force-dynamic";
export default async function MusicModerationPage() {
  if (!(await isFusionAdmin())) redirect("/auth/sign-in");
  return <main className="music-moderation-shell"><header><Link href="/admin">← ADMIN WORKSPACE</Link><span>ROYALTY FUSION</span></header><section><p className="music-room-kicker">COMMUNITY SAFETY</p><h1>Music comment review</h1><p>Held comments stay hidden until an authorised administrator approves them.</p><MusicModerationQueue /></section></main>;
}
