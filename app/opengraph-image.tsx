import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Royalty Fusion — One Royalty. Four Powerful Platforms.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", background: "linear-gradient(125deg,#fffaf3 0%,#f6e7d2 55%,#fdf7ee 100%)", color: "#24180f", fontFamily: "Georgia,serif" }}>
      <div style={{ position: "absolute", width: 600, height: 600, border: "2px solid rgba(177,124,57,.12)", borderRadius: 300, right: -160, top: -220 }} />
      <div style={{ position: "absolute", width: 430, height: 430, border: "2px solid rgba(177,124,57,.10)", borderRadius: 220, left: -140, bottom: -210 }} />
      <div style={{ width: 118, height: 118, display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid #b47d3e", borderRadius: 70, color: "#b47d3e", fontSize: 86, lineHeight: 1 }}>R</div>
      <div style={{ display: "flex", marginTop: 32, fontSize: 66, fontWeight: 700, letterSpacing: 10 }}>ROYALTY <span style={{ color: "#b47d3e", marginLeft: 18 }}>FUSION</span></div>
      <div style={{ display: "flex", marginTop: 16, color: "#8b6a45", fontFamily: "Arial", fontSize: 19, fontWeight: 700, letterSpacing: 9 }}>THE ROYAL PORTFOLIO</div>
      <div style={{ display: "flex", position: "absolute", bottom: 54, color: "#6e5947", fontFamily: "Arial", fontSize: 22, letterSpacing: 2 }}>ONE ROYALTY. FOUR POWERFUL PLATFORMS. ENDLESS POSSIBILITIES.</div>
    </div>,
    { ...size }
  );
}