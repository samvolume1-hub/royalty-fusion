import type { ReactNode } from "react";

type FusionMarkProps = { className?: string; title?: string };

export default function FusionMark({ className = "fusion-mark", title = "Royalty Fusion connected-platform emblem" }: FusionMarkProps) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <title>{title}</title>
      <g fill="none" stroke="#64748b" strokeWidth="4.2" strokeLinecap="round">
        <path d="M29 29L44 44M71 29L56 44M29 71L44 56M71 71L56 56" />
      </g>
      <g>
        <rect x="7" y="7" width="34" height="34" rx="10" fill="#8b5cf6"/>
        <rect x="59" y="7" width="34" height="34" rx="10" fill="#2dd4bf"/>
        <rect x="7" y="59" width="34" height="34" rx="10" fill="#fb7185"/>
        <rect x="59" y="59" width="34" height="34" rx="10" fill="#fbbf24"/>
      </g>
      <g fill="none" stroke="#fff" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 18h14M17 24h14M17 30h8"/>
        <path d="M68 29V18h15v11M72 23h7"/>
        <circle cx="24" cy="76" r="8"/><path d="M24 68v16"/>
        <path d="M68 76h15M77 70l6 6-6 6"/>
      </g>
      <circle cx="50" cy="50" r="12" fill="#111827" stroke="#f8fafc" strokeWidth="3"/>
      <circle cx="50" cy="50" r="4" fill="#2dd4bf"/>
    </svg>
  );
}
