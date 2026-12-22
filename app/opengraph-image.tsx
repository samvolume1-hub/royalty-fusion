import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Royalty Fusion — connected apps, four powerful platforms.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function Emblem() {
  return <svg width="170" height="170" viewBox="0 0 100 100">
    <g fill="none" stroke="#9b7445" strokeWidth="4.2" strokeLinecap="round"><path d="M29 29L44 44M71 29L56 44M29 71L44 56M71 71L56 56"/></g>
    <rect x="7" y="7" width="34" height="34" rx="10" fill="#f2b705"/>
    <rect x="59" y="7" width="34" height="34" rx="10" fill="#d99a16"/>
    <rect x="7" y="59" width="34" height="34" rx="10" fill="#b87932"/>
    <rect x="59" y="59" width="34" height="34" rx="10" fill="#f7d77a"/>
    <g fill="none" stroke="#fff" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"><path d="M17 18h14M17 24h14M17 30h8"/><path d="M68 29V18h15v11M72 23h7"/><circle cx="24" cy="76" r="8"/><path d="M24 68v16M68 76h15M77 70l6 6-6 6"/></g>
    <circle cx="50" cy="50" r="12" fill="#2b1b10" stroke="#fff8ed" strokeWidth="3"/>
    <circle cx="50" cy="50" r="4" fill="#d99a16"/>
  </svg>;
}

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", background: "linear-gradient(125deg,#fffaf1 0%,#f5e7d2 55%,#fff8ed 100%)", color: "#2b1b10", fontFamily: "Arial,Helvetica,sans-serif" }}>
      <div style={{ position: "absolute", width: 600, height: 600, border: "2px solid rgba(185,126,45,.13)", borderRadius: 300, right: -160, top: -220 }} />
      <div style={{ position: "absolute", width: 430, height: 430, border: "2px solid rgba(217,154,22,.12)", borderRadius: 220, left: -140, bottom: -210 }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 210, height: 210, borderRadius: 38, background: "rgba(255,253,247,.9)", border: "1px solid rgba(185,126,45,.24)", boxShadow: "0 20px 45px rgba(154,98,27,.14)" }}><Emblem /></div>
      <div style={{ display: "flex", marginTop: 26, fontSize: 64, fontWeight: 800, letterSpacing: 5 }}>ROYALTY <span style={{ color: "#e5a900", marginLeft: 16 }}>FUSION</span></div>
      <div style={{ display: "flex", marginTop: 14, color: "#80674d", fontSize: 18, fontWeight: 700, letterSpacing: 7 }}>CONNECTED APPS. ONE POWERFUL HUB.</div>
      <div style={{ display: "flex", position: "absolute", bottom: 48, color: "#80674d", fontSize: 20, letterSpacing: 1 }}>ONE ROYALTY. FOUR POWERFUL PLATFORMS. ENDLESS POSSIBILITIES.</div>
    </div>,
    { ...size }
  );
}
