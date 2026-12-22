import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Royalty Fusion — connected apps, four powerful platforms.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function Emblem() {
  return <svg width="170" height="170" viewBox="0 0 100 100">
    <g fill="none" stroke="#64748b" strokeWidth="4.2" strokeLinecap="round"><path d="M29 29L44 44M71 29L56 44M29 71L44 56M71 71L56 56"/></g>
    <rect x="7" y="7" width="34" height="34" rx="10" fill="#8b5cf6"/>
    <rect x="59" y="7" width="34" height="34" rx="10" fill="#2dd4bf"/>
    <rect x="7" y="59" width="34" height="34" rx="10" fill="#fb7185"/>
    <rect x="59" y="59" width="34" height="34" rx="10" fill="#fbbf24"/>
    <g fill="none" stroke="#fff" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"><path d="M17 18h14M17 24h14M17 30h8"/><path d="M68 29V18h15v11M72 23h7"/><circle cx="24" cy="76" r="8"/><path d="M24 68v16M68 76h15M77 70l6 6-6 6"/></g>
    <circle cx="50" cy="50" r="12" fill="#111827" stroke="#f8fafc" strokeWidth="3"/>
    <circle cx="50" cy="50" r="4" fill="#2dd4bf"/>
  </svg>;
}

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", background: "linear-gradient(125deg,#f8faff 0%,#e9edff 55%,#f4fbff 100%)", color: "#111827", fontFamily: "Arial,Helvetica,sans-serif" }}>
      <div style={{ position: "absolute", width: 600, height: 600, border: "2px solid rgba(79,70,229,.10)", borderRadius: 300, right: -160, top: -220 }} />
      <div style={{ position: "absolute", width: 430, height: 430, border: "2px solid rgba(45,212,191,.12)", borderRadius: 220, left: -140, bottom: -210 }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 210, height: 210, borderRadius: 38, background: "rgba(255,255,255,.82)", border: "1px solid rgba(79,70,229,.18)", boxShadow: "0 20px 45px rgba(79,70,229,.12)" }}><Emblem /></div>
      <div style={{ display: "flex", marginTop: 26, fontSize: 64, fontWeight: 800, letterSpacing: 5 }}>ROYALTY <span style={{ color: "#4f46e5", marginLeft: 16 }}>FUSION</span></div>
      <div style={{ display: "flex", marginTop: 14, color: "#526078", fontSize: 18, fontWeight: 700, letterSpacing: 7 }}>CONNECTED APPS. ONE POWERFUL HUB.</div>
      <div style={{ display: "flex", position: "absolute", bottom: 48, color: "#475569", fontSize: 20, letterSpacing: 1 }}>ONE ROYALTY. FOUR POWERFUL PLATFORMS. ENDLESS POSSIBILITIES.</div>
    </div>,
    { ...size }
  );
}
