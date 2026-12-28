import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://royalty-fusion-preview.onrender.com";
const siteTitle = "Royalty Fusion | One Royalty. Four Powerful Platforms.";
const siteDescription = "One home for four independent platforms: Royalty Music Hub, Tizibane Social Media App, VisitMe App and Tizibane Business World.";
// Version the social image URL so Facebook and other crawlers fetch the current artwork again.
const shareImageUrl = new URL("/opengraph-image?v=20261228-2", siteUrl).toString();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: "Royalty Fusion",
  category: "technology",
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
  openGraph: {
    type: "website",
    locale: "en_ZM",
    url: siteUrl,
    siteName: "Royalty Fusion",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: shareImageUrl, secureUrl: shareImageUrl, type: "image/png", width: 1200, height: 630, alt: "Royalty Fusion — The Royal Portfolio" }]
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: shareImageUrl, alt: "Royalty Fusion — The Royal Portfolio" }]
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#21170f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
