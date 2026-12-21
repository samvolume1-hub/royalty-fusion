import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Royalty Fusion | One Royalty. Four Powerful Platforms.",
  description: "Discover the Royalty digital ecosystem: music, social connections, people and business.",
  applicationName: "Royalty Fusion"
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#21170f" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
