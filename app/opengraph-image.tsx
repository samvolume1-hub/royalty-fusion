import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Royalty Fusion — One Royalty. Four Powerful Platforms.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function Emblem() {
  return <svg width="150" height="150" viewBox="0 0 88 88">
    <circle cx="43" cy="44" r="29" fill="none" stroke="#b47d3e" strokeWidth="2.8" />
    <circle cx="43" cy="44" r="21" fill="none" stroke="#b47d3e" strokeWidth="1.4" opacity=".7" />
    <circle cx="17" cy="22" r="7" fill="#fff8ed" stroke="#b47d3e" strokeWidth="2.2" />
    <circle cx="69" cy="63" r="6" fill="#fff8ed" stroke="#b47d3e" strokeWidth="2.2" />
    <path d="M61 7l2.2 5.2 5.5.5-4.2 3.5 1.3 5.4-4.8-2.9-4.7 2.9 1.2-5.4-4.1-3.5 5.4-.5zM18 61l1.6 3.7 4 .4-3 2.5.9 3.9-3.5-2.1-3.4 2.1.9-3.9-3-2.5 4-.4z" fill="#b47d3e" />
    <text x="43" y="55" textAnchor="middle" fontSize="34" fontWeight="700" fontFamily="Georgia,serif" fill="#8e5f2d">R</text>
  </svg>;
}

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", background: "linear-gradient(125deg,#fffaf3 0%,#f6e7d2 55%,#fdf7ee 100%)", color: "#24180f", fontFamily: "Georgia,serif" }}>
      <div style={{ position: "absolute", width: 600, height: 600, border: "2px solid rgba(177,124,57,.12)", borderRadius: 300, right: -160, top: -220 }} />
      <div style={{ position: "absolute", width: 430, height: 430, border: "2px solid rgba(177,124,57,.10)", borderRadius: 220, left: -140, bottom: -210 }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 190, height: 190, borderRadius: 100, background: "rgba(255,255,255,.7)", border: "1px solid rgba(180,125,62,.25)" }}><Emblem /></div>
      <div style={{ display: "flex", marginTop: 24, fontSize: 64, fontWeight: 700, letterSpacing: 9 }}>ROYALTY <span style={{ color: "#b47d3e", marginLeft: 16 }}>FUSION</span></div>
      <div style={{ display: "flex", marginTop: 14, color: "#8b6a45", fontFamily: "Arial", fontSize: 18, fontWeight: 700, letterSpacing: 8 }}>THE ROYAL PORTFOLIO</div>
      <div style={{ display: "flex", position: "absolute", bottom: 48, color: "#6e5947", fontFamily: "Arial", fontSize: 20, letterSpacing: 1 }}>ONE ROYALTY. FOUR POWERFUL PLATFORMS. ENDLESS POSSIBILITIES.</div>
    </div>,
    { ...size }
  );
}
