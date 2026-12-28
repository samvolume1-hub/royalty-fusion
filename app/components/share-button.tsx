"use client";

import { useState } from "react";

const title = "Royalty Fusion — The Royal Portfolio";
const message = "Explore Royalty Fusion: one home for four powerful platforms.";
const shareUrl = "https://royalty-fusion-preview.onrender.com/?share=20261228";

const destinations = [
  { label: "WhatsApp", mark: "wa", glyph: "◔", href: (url: string, text: string) => `https://wa.me/?text=${text}%20${url}` },
  { label: "Facebook", mark: "fb", glyph: "f", href: (url: string) => `https://www.facebook.com/sharer/sharer.php?u=${url}` },
  { label: "X", mark: "x", glyph: "𝕏", href: (url: string, text: string) => `https://twitter.com/intent/tweet?text=${text}&url=${url}` },
  { label: "Telegram", mark: "tg", glyph: "➤", href: (url: string, text: string) => `https://t.me/share/url?url=${url}&text=${text}` },
  { label: "LinkedIn", mark: "in", glyph: "in", href: (url: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
  { label: "Email", mark: "mail", glyph: "✉", href: (url: string, text: string) => `mailto:?subject=${encodeURIComponent(title)}&body=${text}%0A${url}` }
];

export default function ShareButton() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const encodedUrl = () => encodeURIComponent(shareUrl);
  const encodedText = () => encodeURIComponent(message);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  async function useDeviceShare() {
    if (navigator.share) {
      try {
        await navigator.share({ title, text: message, url: shareUrl });
      } catch (error) {
        if (!(error instanceof Error && error.name === "AbortError")) setOpen(true);
      }
    } else {
      await copyLink();
    }
  }

  return (
    <div className="fusion-share">
      <button className="fusion-share-trigger" type="button" onClick={() => setOpen((value) => !value)} aria-haspopup="true" aria-expanded={open}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.7 6.6-4.3M8.7 13.3l6.6 4.3" /></svg>
        SHARE ROYALTY FUSION
        <span className="fusion-share-chevron" aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      {open && <div className="fusion-share-menu" role="dialog" aria-label="Share Royalty Fusion">
        <button className="fusion-share-close" type="button" onClick={() => setOpen(false)} aria-label="Close share options">×</button><div className="fusion-share-heading"><span className="fusion-share-kicker">PASS IT ON</span><strong>Share the Royal Portfolio</strong><p>Choose where you’d like to share our world.</p></div>
        <div className="fusion-share-grid">
          {destinations.map((item) => <a className={`fusion-share-option ${item.mark}`} key={item.label} href={item.href(encodedUrl(), encodedText())} target={item.label === "Email" ? undefined : "_blank"} rel={item.label === "Email" ? undefined : "noopener noreferrer"}>
            <span className="fusion-share-icon" aria-hidden="true">{item.glyph}</span><span>{item.label}</span>
          </a>)}
        </div>
        <div className="fusion-share-bottom">
          <button className="fusion-copy-link" type="button" onClick={copyLink}>{copied ? "✓ LINK COPIED" : "COPY LINK"}</button>
          <button className="fusion-device-share" type="button" onClick={useDeviceShare}>MORE SHARE OPTIONS ↗</button>
        </div>
        {copied && <span className="fusion-share-status" role="status">Your Royalty Fusion link is ready to paste.</span>}
      </div>}
    </div>
  );
}
