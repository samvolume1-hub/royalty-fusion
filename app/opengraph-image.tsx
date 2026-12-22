import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Royalty Fusion — The Royal Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function Emblem() {
  return <svg width="470" height="470" viewBox="0 0 100 100">
    <g fill="none" stroke="#b77908" strokeWidth="4.5" strokeLinecap="round">
      <path d="M29 29L44 44M71 29L56 44M29 71L44 56M71 71L56 56"/>
    </g>
    <rect x="5" y="5" width="36" height="36" rx="11" fill="#ffd84a"/>
    <rect x="59" y="5" width="36" height="36" rx="11" fill="#f5bd16"/>
    <rect x="5" y="59" width="36" height="36" rx="11" fill="#f8c52c"/>
    <rect x="59" y="59" width="36" height="36" rx="11" fill="#ffe889"/>
    <g fill="none" stroke="#fffdf5" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 17h16M15 24h16M15 31h10"/>
      <path d="M68 30V16h17v14M73 23h8"/>
      <circle cx="23" cy="77" r="8"/><path d="M23 69v16"/>
      <path d="M68 77h17M78 70l7 7-7 7"/>
    </g>
    <circle cx="50" cy="50" r="13.5" fill="#5a3909" stroke="#fff2bd" strokeWidth="3.5"/>
    <circle cx="50" cy="50" r="5.5" fill="#ffdc55"/>
  </svg>;
}

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", background: "radial-gradient(ellipse at 28% 48%,rgba(255,205,45,.38),transparent 42%),linear-gradient(125deg,#fff9e9 0%,#f5e5b9 54%,#fffaf0 100%)", color: "#2b1b10", fontFamily: "Arial,Helvetica,sans-serif" }}>
      <div style={{ position: "absolute", width: 760, height: 760, border: "2px solid rgba(205,145,12,.16)", borderRadius: 380, left: -280, top: -330 }}/>
      <div style={{ position: "absolute", width: 560, height: 560, border: "2px solid rgba(244,185,0,.17)", borderRadius: 280, right: -220, bottom: -330 }}/>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 510, height: 510, borderRadius: 82, background: "rgba(255,255,250,.88)", border: "3px solid rgba(241,190,26,.72)", boxShadow: "0 28px 76px rgba(154,98,27,.2),0 0 90px rgba(255,205,50,.42)", flexShrink: 0 }}>
        <Emblem />
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 560, marginLeft: 42, paddingRight: 24 }}>
        <div style={{ display: "flex", color: "#9a6a12", fontSize: 19, fontWeight: 800, letterSpacing: 7, marginBottom: 22 }}>THE ROYAL PORTFOLIO</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 70, lineHeight: 1.02, fontWeight: 900, letterSpacing: 1 }}>
          <span>ROYALTY</span>
          <span style={{ color: "#e6a900" }}>FUSION</span>
        </div>
        <div style={{ width: 112, height: 5, borderRadius: 3, background: "#f2b705", marginTop: 27, marginBottom: 24 }}/>
        <div style={{ display: "flex", color: "#68491d", fontSize: 23, fontWeight: 700, lineHeight: 1.35 }}>ONE ROYALTY.<br/>FOUR POWERFUL PLATFORMS.</div>
        <div style={{ display: "flex", color: "#9b7a45", fontSize: 17, letterSpacing: 1.3, marginTop: 25 }}>ONE HOME. ENDLESS POSSIBILITIES.</div>
      </div>
    </div>,
    { ...size }
  );
}
