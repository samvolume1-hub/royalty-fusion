"use client";

import { useState } from "react";

const title = "Royalty Fusion — The Royal Portfolio";
const message = "Explore Royalty Fusion: one home for four powerful platforms.";

export default function ShareButton() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = () => window.location.href;
  const encodedUrl = () => encodeURIComponent(shareUrl());
  const encodedText = () => encodeURIComponent(message);

  async function handleShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text: message, url: shareUrl() });
        setOpen(false);
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    setOpen((value) => !value);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setOpen(true);
    }
  }

  const destinations = [
    { label: "WhatsApp", href: () => `https://wa.me/?text=${encodedText()}%20${encodedUrl()}` },
    { label: "Facebook", href: () => `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl()}` },
    { label: "X", href: () => `https://twitter.com/intent/tweet?text=${encodedText()}&url=${encodedUrl()}` },
    { label: "Telegram", href: () => `https://t.me/share/url?url=${encodedUrl()}&text=${encodedText()}` },
    { label: "LinkedIn", href: () => `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl()}` },
    { label: "Email", href: () => `mailto:?subject=${encodeURIComponent(title)}&body=${encodedText()}%0A${encodedUrl()}` }
  ];

  return (
    <div className="fusion-share">
      <button className="fusion-share-trigger" type="button" onClick={handleShare} aria-haspopup="true" aria-expanded={open}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.7 6.6-4.3M8.7 13.3l6.6 4.3" /></svg>
        SHARE ROYALTY FUSION
      </button>
      {open && (
        <div className="fusion-share-menu" role="group" aria-label="Share Royalty Fusion">
          {destinations.map((item) => (
            <a key={item.label} href={item.href()} target={item.label === "Email" ? undefined : "_blank"} rel={item.label === "Email" ? undefined : "noopener noreferrer"}>{item.label}</a>
          ))}
          <button type="button" onClick={copyLink}>{copied ? "LINK COPIED" : "COPY LINK"}</button>
        </div>
      )}
      {copied && <span className="fusion-share-status" role="status">Link copied</span>}
    </div>
  );
}
