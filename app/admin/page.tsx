import { redirect } from "next/navigation";
import Link from "next/link";
import { getAuth } from "@/lib/auth/server";
import { isFusionAdmin } from "@/lib/admin";
import { signOutAdmin } from "./actions";
import AdminDashboard from "./dashboard";
export const dynamic = "force-dynamic";
export default async function AdminPage() {
  const { data: session } = await getAuth().getSession();
  if (!session?.user) redirect("/auth/sign-in");
  if (!(await isFusionAdmin())) redirect("/");
  return <main className="admin-shell">
    <header className="admin-topbar"><Link className="brand" href="/"><span>ROYALTY <b>FUSION</b><small>PORTFOLIO CONTROL</small></span></Link><form action={signOutAdmin}><button className="admin-link" type="submit">SIGN OUT ↗</button></form></header>
    <section className="admin-intro"><p className="eyebrow">PRIVATE WORKSPACE</p><h1>Portfolio control.</h1><p className="muted">Add platforms, refine descriptions, change destinations, reorder cards or temporarily hide a platform.</p></section>
    <p className="muted"><Link className="text-link" href="/admin/music-moderation">Open Music Comment Moderation →</Link></p><AdminDashboard />
  </main>;
}
