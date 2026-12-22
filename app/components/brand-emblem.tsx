"use client";

export default function BrandEmblem({ slug }: { slug: string }) {
  const palette = slug === "royalty-music-hub"
    ? { a: "#ffd65a", b: "#f39a35", dark: "#a95715" }
    : slug === "visitme-app"
      ? { a: "#72d8ff", b: "#2587ed", dark: "#164fae" }
      : slug === "tizibane-business-world"
        ? { a: "#ffc27d", b: "#e9783b", dark: "#9b4827" }
        : { a: "#ff9bd0", b: "#9869f4", dark: "#5842bd" };
  const id = slug.replace(/[^a-z0-9]/g, "");
  return (
    <svg className="brand-emblem-art" viewBox="0 0 112 112" role="img" aria-label={slug + " colorful emblem"}>
      <defs>
        <linearGradient id={id + "bubble"} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={palette.a}/><stop offset="1" stopColor={palette.b}/>
        </linearGradient>
        <linearGradient id={id + "gloss"} x1="0" y1="0" x2=".8" y2="1">
          <stop stopColor="#fff" stopOpacity=".9"/><stop offset="1" stopColor="#fff" stopOpacity=".08"/>
        </linearGradient>
        <filter id={id + "shadow"} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor={palette.dark} floodOpacity=".22"/>
        </filter>
      </defs>
      <circle cx="56" cy="56" r="53" fill={palette.b} opacity=".12"/>
      <circle cx="56" cy="55" r="45" fill={"url(#" + id + "bubble)"} filter={"url(#" + id + "shadow)"}/>
      <ellipse cx="42" cy="28" rx="25" ry="12" fill="#fff" opacity=".2" transform="rotate(-25 42 28)"/>
      <circle cx="56" cy="55" r="39" fill={"url(#" + id + "gloss)"} opacity=".25"/>
      {slug === "royalty-music-hub" ? (
        <>
          <path d="M29 46a27 27 0 0 1 54 0" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round"/>
          <rect x="23" y="43" width="13" height="27" rx="6" fill="#fff"/><rect x="76" y="43" width="13" height="27" rx="6" fill="#fff"/>
          <text x="56" y="83" textAnchor="middle" fontSize="64" fontWeight="900" fontFamily="Georgia,serif" fill="#fff" stroke={palette.dark} strokeWidth="1.5">R</text>
          <path d="M40 28l-5-12 12 5 9-13 9 13 12-5-5 12z" fill="#fff" stroke={palette.dark} strokeWidth="1"/>
          <circle cx="56" cy="19" r="3" fill="#f5c34b"/>
        </>
      ) : slug === "visitme-app" ? (
        <>
          <path d="M30 34l26 43 26-43H66L56 52 46 34z" fill="#fff" stroke={palette.dark} strokeWidth="1.5" strokeLinejoin="round"/>
          <circle cx="28" cy="28" r="7" fill="#fff"/><circle cx="84" cy="28" r="7" fill="#fff"/>
          <circle cx="56" cy="88" r="5" fill="#fff" opacity=".95"/>
          <path d="M18 43l7 7-7 7-7-7zM94 43l7 7-7 7-7-7z" fill="#fff"/>
        </>
      ) : slug === "tizibane-business-world" ? (
        <>
          <path d="M17 48l15-16 17 10 7 7 7-7 17-10 15 16-17 24-15-8-7-5-7 5-15 8z" fill="#fff"/>
          <path d="M31 36l-9-9-12 12 12 15 11-10M81 36l9-9 12 12-12 15-11-10" fill="#fff" opacity=".92"/>
          <path d="M39 48l12 11 7-5 7 5 10-10M32 58l10 9 9-7M80 58l-10 9-9-7" fill="none" stroke={palette.dark} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M49 41l7-6 7 6-7 7z" fill="#ffe8a8"/>
        </>
      ) : slug === "tizibane-social-media-app" ? (
        <>
          <path d="M29 25h54v15H64v48H48V40H29z" fill="#fff" stroke={palette.dark} strokeWidth="1.5" strokeLinejoin="round"/>
          <circle cx="22" cy="28" r="6" fill="#fff"/><circle cx="90" cy="79" r="6" fill="#fff"/>
          <path d="M18 76l7-7 7 7-7 7zM86 26l7-7 7 7-7 7z" fill="#fff"/>
        </>
      ) : (
        <>
          <path d="M56 17l9 22 23 3-17 16 5 23-20-12-20 12 5-23-17-16 23-3z" fill="#fff" stroke={palette.dark} strokeWidth="1.5" strokeLinejoin="round"/>
          <circle cx="23" cy="26" r="6" fill="#fff"/><circle cx="89" cy="83" r="6" fill="#fff"/>
          <circle cx="88" cy="25" r="3" fill="#fff"/><circle cx="24" cy="84" r="3" fill="#fff"/>
        </>
      )}
    </svg>
  );
}
