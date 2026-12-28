"use client";

import { useEffect, useState } from "react";
import { defaultProjects, type PortfolioProject } from "@/lib/default-projects";
import PlatformCarousel from "@/app/components/platform-carousel";
import ProjectCard from "@/app/components/project-card";
import { getCardTheme } from "@/lib/card-themes";

type PortfolioLayout = "grid" | "list" | "compact";
type CarouselImage = { src: string; alt: string; title: string; eyebrow: string };
const PROJECTS_CACHE_KEY = "royalty-fusion:portfolio:v1";
const LAYOUT_CACHE_KEY = "royalty-fusion:layout:v1";
const REQUEST_TIMEOUT_MS = 4_500;

function readCache<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function writeCache(key: string, value: unknown) {
  try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage may be disabled or full */ }
}
async function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try { return await fetch(url, { cache: "no-store", signal: controller.signal }); }
  finally { window.clearTimeout(timeout); }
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

export default function PortfolioLaunchpad() {
  const [projects, setProjects] = useState<PortfolioProject[]>(defaultProjects);
  const [layout, setLayout] = useState<PortfolioLayout>("grid");
  const [connectionNote, setConnectionNote] = useState("");

  useEffect(() => {
    let cancelled = false;
    // Read browser storage asynchronously so React does not cascade state updates
    // synchronously from the effect body; the SSR-safe defaults render immediately.
    void Promise.resolve().then(() => {
      if (cancelled) return;
      const cachedProjects = readCache<PortfolioProject[]>(PROJECTS_CACHE_KEY, defaultProjects);
      if (Array.isArray(cachedProjects) && cachedProjects.length > 0) setProjects(cachedProjects);
      const cachedLayout = readCache<PortfolioLayout>(LAYOUT_CACHE_KEY, "grid");
      if (cachedLayout === "grid" || cachedLayout === "list" || cachedLayout === "compact") setLayout(cachedLayout);
    });

    async function refreshProjects() {
      let lastError: unknown;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const response = await fetchWithTimeout("/api/projects");
          if (!response.ok) throw new Error(`Portfolio request failed (${response.status}).`);
          const data = await response.json() as { projects?: PortfolioProject[] };
          if (!Array.isArray(data.projects) || data.projects.length === 0) throw new Error("No portfolio projects returned.");
          if (cancelled) return;
          setProjects(data.projects);
          writeCache(PROJECTS_CACHE_KEY, data.projects);
          setConnectionNote("");
          return;
        } catch (error) {
          lastError = error;
          if (attempt < 2) await new Promise((resolve) => window.setTimeout(resolve, 600 * (2 ** attempt)));
        }
      }
      if (!cancelled) setConnectionNote("Showing the saved app launchpad while Fusion reconnects.");
      console.warn("Fusion launchpad refresh failed; retained last-known-good data.", lastError);
    }

    async function refreshLayout() {
      try {
        const response = await fetchWithTimeout("/api/portfolio-settings");
        if (!response.ok) return;
        const data = await response.json() as { layout?: PortfolioLayout };
        if (!cancelled && (data.layout === "grid" || data.layout === "list" || data.layout === "compact")) {
          setLayout(data.layout);
          writeCache(LAYOUT_CACHE_KEY, data.layout);
        }
      } catch {
        // The launchpad uses its cached/default layout and is independent of this request.
      }
    }

    void refreshProjects();
    void refreshLayout();
    return () => { cancelled = true; };
  }, []);

  return <section className="portfolio" aria-labelledby="portfolio-heading">
    <div className="section-heading"><div><p className="eyebrow">CHOOSE YOUR DESTINATION</p><h2 id="portfolio-heading">Pick an app. Click to open.</h2></div><p className="section-note">Choose any app below and click to launch.</p></div>
    {connectionNote && <p className="section-note" role="status">{connectionNote}</p>}
    {projects.length === 0 ? <p className="section-note">The collection is being refreshed. Please check back soon.</p> : <div className={`project-grid layout-${layout}`}>{projects.map((project, index) => <ProjectCard key={project.id} url={project.url} name={project.name} slug={project.slug} theme={getCardTheme(project.card_theme ?? defaultProjects.find((item) => item.slug === project.slug)?.card_theme)}>
      <div className="card-topline"><span>0{index + 1}</span><span>{project.category}</span></div>
      <PlatformCarousel slug={project.slug} url={project.url} name={project.name} logoUrl={project.logo_url ?? undefined} images={(project.carousel_images ?? []) as CarouselImage[]} />
      <div className="project-card-copy"><h3>{project.name}</h3><p>{project.description}</p></div>
      <a className="launch-link" href={project.url} target="_blank" rel="noreferrer">{launchLabel(project.slug)} <span aria-hidden="true">↗</span></a>
    </ProjectCard>)}</div>}
  </section>;
}
