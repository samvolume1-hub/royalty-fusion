import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Royalty Fusion — The Royal Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function Emblem() {
  return <svg width="360" height="360" viewBox="0 0 100 100">
    <g fill="none" stroke="#e2a900" strokeWidth="4.8" strokeLinecap="round"><path d="M29 29L44 44M71 29L56 44M29 71L44 56M71 71L56 56"/></g>
    <rect x="5" y="5" width="36" height="36" rx="11" fill="#ffd84a"/>
    <rect x="59" y="5" width="36" height="36" rx="11" fill="#f4b900"/>
    <rect x="5" y="59" width="36" height="36" rx="11" fill="#ffca28"/>
    <rect x="59" y="59" width="36" height="36" rx="11" fill="#ffe889"/>
    <g fill="none" stroke="#fffdf5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M15 17h16M15 24h16M15 31h10"/><path d="M68 30V16h17v14M73 23h8"/><circle cx="23" cy="77" r="8"/><path d="M23 69v16M68 77h17M78 70l7 7-7 7"/></g>
    <circle cx="50" cy="50" r="13" fill="#3b260d" stroke="#fff4c4" strokeWidth="3.5"/>
    <circle cx="50" cy="50" r="5" fill="#ffd84a"/>
  </svg>;
}

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", background: "radial-gradient(ellipse at 50% 34%,rgba(255,215,65,.42),transparent 40%),linear-gradient(125deg,#fff9df 0%,#f7e9bd 55%,#fffbe9 100%)", color: "#2b1b10", fontFamily: "Arial,Helvetica,sans-serif" }}>
      <div style={{ position: "absolute", width: 680, height: 680, border: "2px solid rgba(226,169,0,.17)", borderRadius: 340, right: -180, top: -270 }} />
      <div style={{ position: "absolute", width: 500, height: 500, border: "2px solid rgba(244,185,0,.16)", borderRadius: 250, left: -170, bottom: -260 }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 400, height: 400, borderRadius: 66, background: "rgba(255,255,250,.82)", border: "2px solid rgba(241,190,26,.58)", boxShadow: "0 28px 76px rgba(154,98,27,.18),0 0 75px rgba(255,205,50,.34)" }}><Emblem /></div>
      <div style={{ display: "flex", marginTop: 14, fontSize: 52, fontWeight: 800, letterSpacing: 5 }}>ROYALTY <span style={{ color: "#f0b900", marginLeft: 16 }}>FUSION</span></div>
      <div style={{ display: "flex", marginTop: 9, color: "#9a6b17", fontSize: 17, fontWeight: 700, letterSpacing: 7 }}>THE ROYAL PORTFOLIO</div>
      <div style={{ display: "flex", position: "absolute", bottom: 32, color: "#80602c", fontSize: 16, letterSpacing: 1 }}>ONE ROYALTY. FOUR POWERFUL PLATFORMS. ENDLESS POSSIBILITIES.</div>
    </div>,
    { ...size }
  );
}
