import Link from "next/link";
import { getSql } from "@/lib/db";
import { defaultProjects, type PortfolioProject } from "@/lib/default-projects";
import PlatformCarousel from "@/app/components/platform-carousel";
import ProjectCard from "@/app/components/project-card";
import SocialLinks from "@/app/components/social-links";
import ShareButton from "@/app/components/share-button";
import { getCardTheme } from "@/lib/card-themes";
export const dynamic = "force-dynamic";
type PortfolioLayout = "grid" | "list" | "compact";
type CarouselImage = { src: string; alt: string; title: string; eyebrow: string };
async function loadProjects(): Promise<PortfolioProject[]> {
  if (!process.env.DATABASE_URL) return defaultProjects;
  try {
    const sql = getSql();
    const rows = await sql`SELECT id, slug, name, description, url, category, sort_order, card_theme, logo_url, carousel_images FROM portfolio_projects WHERE is_active = true ORDER BY sort_order ASC, created_at ASC`;
    return rows as PortfolioProject[];
  } catch (error) {
    console.error("Fusion database is not ready yet:", error);
    return defaultProjects;
  }
}
async function loadLayout(): Promise<PortfolioLayout> {
  if (!process.env.DATABASE_URL) return "grid";
  try {
    const sql = getSql();
    const rows = await sql`SELECT layout FROM portfolio_settings WHERE id = 1 LIMIT 1`;
    const layout = rows[0]?.layout;
    return layout === "list" || layout === "compact" ? layout : "grid";
  } catch (error) {
    console.error("Fusion portfolio settings are not ready yet:", error);
    return "grid";
  }
}
function launchLabel(slug: string): string {
  const labels: Record<string, string> = {
    "royalty-music-hub": "OPEN MUSIC HUB",
    "tizibane-social-media-app": "OPEN SOCIAL APP",
    "visitme-app": "OPEN VISITME",
    "tizibane-business-world": "OPEN BUSINESS PLATFORM",
  };
  return labels[slug] ?? "OPEN PLATFORM";
}
function FusionMark() {
  return <svg className="fusion-mark" viewBox="0 0 88 88" role="img" aria-label="Royalty Fusion emblem">
    <circle cx="43" cy="44" r="27" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <circle cx="43" cy="44" r="19" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".65" />
    <circle cx="18" cy="24" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="67" cy="61" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M61 13l2.2 5.2 5.5.5-4.2 3.5 1.3 5.4-4.8-2.9-4.7 2.9 1.2-5.4-4.1-3.5 5.4-.5zM19 62l1.6 3.7 4 .4-3 2.5.9 3.9-3.5-2.1-3.4 2.1.9-3.9-3-2.5 4-.4z" fill="currentColor" />
    <text x="43" y="55" textAnchor="middle" fontSize="34" fontWeight="700" fontFamily="Georgia,serif" fill="currentColor">R</text>
  </svg>;
}
export default async function Home() {
  const [projects, layout] = await Promise.all([loadProjects(), loadLayout()]);
  return <main className="site-shell">
    <div className="watermark" aria-hidden="true"><FusionMark /></div>
    <header className="topbar">
      <div className="header-tagline">One home.<br /><em>Endless possibilities.</em></div>
      <Link className="admin-link" href="/auth/sign-in">ADMIN ACCESS <span aria-hidden="true">↗</span></Link>
    </header>
    <section className="hero">
      <div className="hero-brand-lockup"><span className="hero-brand-emblem"><FusionMark /></span><div className="hero-brand-name">ROYALTY <b>FUSION</b></div><p className="hero-brand-subtitle">THE ROYAL PORTFOLIO</p></div>
      <p className="hero-copy">APP LAUNCHPAD</p>
      <div className="hero-rule"><span /><span /></div>
      <ShareButton />
    </section>
    <section className="portfolio" aria-labelledby="portfolio-heading">
      <div className="section-heading"><div><p className="eyebrow">CHOOSE YOUR DESTINATION</p><h2 id="portfolio-heading">Pick an app. Click to open.</h2></div><p className="section-note">Choose any app below and click to launch.</p></div>
      {projects.length === 0 ? <p className="section-note">The collection is being refreshed. Please check back soon.</p> : <div className={`project-grid layout-${layout}`}>{projects.map((project, index) => <ProjectCard key={project.id} url={project.url} name={project.name} slug={project.slug} theme={getCardTheme(project.card_theme ?? defaultProjects.find((item) => item.slug === project.slug)?.card_theme)}>
        <div className="card-topline"><span>0{index + 1}</span><span>{project.category}</span></div>
        <PlatformCarousel slug={project.slug} url={project.url} name={project.name} logoUrl={project.logo_url ?? undefined} images={(project.carousel_images ?? []) as CarouselImage[]} />
        <div className="project-card-copy"><h3>{project.name}</h3><p>{project.description}</p></div>
        <a className="launch-link" href={project.url} target="_blank" rel="noreferrer">{launchLabel(project.slug)} <span aria-hidden="true">↗</span></a>
      </ProjectCard>)}</div>}
    </section>
    <section className="social-strip" aria-label="Connect with Royalty">
      <SocialLinks />
    </section>
    <footer className="footer"><div className="footer-brand">ROYALTY <b>FUSION</b></div><p>Independent platforms. One shared vision.</p><small>© {new Date().getFullYear()} ROYALTY FUSION</small></footer>
  </main>;
}
