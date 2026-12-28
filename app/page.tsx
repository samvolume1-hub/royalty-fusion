import Link from "next/link";
import SocialLinks from "@/app/components/social-links";
import MusicRoom from "@/app/components/music-room";
import ShareButton from "@/app/components/share-button";
import FusionMark from "@/app/components/fusion-mark";
import PortfolioLaunchpad from "@/app/components/portfolio-launchpad";

export default function Home() {
  return <main className="site-shell">
    <div className="watermark" aria-hidden="true"><FusionMark /></div>
    <header className="topbar">
      <div className="header-tagline">One home.<br /><em>Endless possibilities.</em></div>
      <Link className="admin-link" href="/auth/sign-in">ADMIN ACCESS <span aria-hidden="true">↗</span></Link>
    </header>
    <section className="hero">
      <div className="hero-brand-lockup"><span className="hero-brand-emblem"><FusionMark /></span><div className="hero-brand-name">ROYALTY <b>FUSION</b></div><p className="hero-brand-subtitle">THE ROYAL PORTFOLIO</p></div>
      <p className="hero-copy">APP LAUNCHPAD</p>
      <div className="hero-rule"><span /><span /></div>
      <ShareButton />
    </section>
    <PortfolioLaunchpad />
    <MusicRoom />
    <section className="social-strip" aria-label="Connect with Royalty">
      <SocialLinks />
    </section>
    <footer className="footer"><div className="footer-brand">ROYALTY <b>FUSION</b></div><p>Independent platforms. One shared vision.</p><small>© {new Date().getFullYear()} ROYALTY FUSION</small></footer>
  </main>;
}
