"use client";

import type { KeyboardEvent, MouseEvent, ReactNode } from "react";

export default function ProjectCard({ url, name, slug, children }: { url: string; name: string; slug: string; children: ReactNode }) {
  const openPlatform = () => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    const target = event.target;
    if (target instanceof Element && target.closest("a, button, input, select, textarea, [role='button']")) return;
    openPlatform();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPlatform();
    }
  };

  return (
    <article
      className="project-card"
      data-platform={slug}
      role="link"
      tabIndex={0}
      aria-label={`Open ${name}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      style={{ cursor: "pointer" }}
    >
      {children}
    </article>
  );
}
