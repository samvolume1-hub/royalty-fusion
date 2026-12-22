"use client";

export default function BrandEmblem({ slug }: { slug: string }) {
  const colors = slug === "royalty-music-hub" ? ["#f9c84b", "#f28b28", "#a95715"]
    : slug === "visitme-app" ? ["#79d8ff", "#2587ed", "#2256c7"]
    : slug === "tizibane-business-world" ? ["#ffbd72", "#e87937", "#9b4b25"]
    : ["#ff8fc7", "#a96bf3", "#5d53d8"];
  const id = slug.replace(/[^a-z0-9]/g, "");
  return <svg className="brand-emblem-art" viewBox="0 0 100 100" role="img" aria-label="Colorful platform emblem">
    <defs>
      <linearGradient id={id+"bg"} x1="0" y1="0" x2="1" y2="1"><stop stopColor={colors[0]}/><stop offset="1" stopColor={colors[1]}/></linearGradient>
      <linearGradient id={id+"shine"} x1="0" y1="0" x2="0.8" y2="1"><stop stopColor="#fff" stopOpacity=".92"/><stop offset="1" stopColor="#fff" stopOpacity=".12"/></linearGradient>
      <filter id={id+"shadow"} x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="3" floodColor={colors[2]} floodOpacity=".25"/></filter>
    </defs>
    <circle cx="50" cy="50" r="46" fill={`url(#${id}bg)`} opacity=".16"/>
    <circle cx="50" cy="50" r="39" fill={`url(#${id}bg)`} filter={`url(#${id}shadow)`}/>
    <circle cx="50" cy="50" r="35" fill={`url(#${id}shine)`} opacity=".42"/>
    {slug === "royalty-music-hub" ? <>
      <path d="M27 25h42v8H36v15h28v8H36v20H27z" fill="#fff" opacity=".35"/>
      <text x="50" y="70" textAnchor="middle" fontSize="58" fontWeight="900" fontFamily="Georgia,serif" fill="#fff" stroke={colors[2]} strokeWidth="1.2">R</text>
      <path d="M73 17l3.5 7 7.5 1-5.5 5.2 1.4 7.6-6.9-3.8-6.8 3.8 1.3-7.6-5.5-5.2 7.6-1z" fill="#fff"/>
    </> : slug === "visitme-app" ? <>
      <circle cx="50" cy="32" r="12" fill="#fff"/><circle cx="27" cy="44" r="9" fill="#fff" opacity=".94"/><circle cx="73" cy="44" r="9" fill="#fff" opacity=".94"/>
      <path d="M27 75c0-17 9-27 23-27s23 10 23 27z" fill="#fff"/><path d="M9 72c0-13 7-20 18-20 5 0 9 2 12 5-7 5-10 12-10 20H9zM91 72c0-13-7-20-18-20-5 0-9 2-12 5 7 5 10 12 10 20h20z" fill="#fff" opacity=".9"/>
    </> : slug === "tizibane-business-world" ? <>
      <path d="M18 48l15-14 17 9 17-9 15 14-16 19-16-8-16 8z" fill="#fff"/>
      <path d="M28 39l-7-7-9 9 9 12 9-8M72 39l7-7 9 9-9 12-9-8" fill="#fff" opacity=".85"/>
      <path d="M39 45l10 9 11-8M33 56l9 8M66 56l-9 8" stroke={colors[2]} strokeWidth="4" strokeLinecap="round" fill="none"/>
      <path d="M43 39l7-5 7 5-7 5z" fill="#ffe6a4"/>
    </> : <>
      <path d="M44 23h12v25h18v12H56v17H44V60H26V48h18z" fill="#fff" stroke="#fff" strokeWidth="2" strokeLinejoin="round"/>
      <circle cx="25" cy="24" r="7" fill="#fff"/><circle cx="75" cy="76" r="7" fill="#fff"/>
      <path d="M18 68l6-6 6 6-6 6zM70 24l6-6 6 6-6 6z" fill="#fff"/>
    </>}
  </svg>;
}
