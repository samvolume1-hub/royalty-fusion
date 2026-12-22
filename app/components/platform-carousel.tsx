"use client";

import { useEffect, useMemo, useState } from "react";

type Slide = { src: string; alt: string; title: string; eyebrow: string };
type CarouselSet = { slides: Slide[] };

const carouselSets: Record<string, CarouselSet> = {
  "royalty-music-hub": {
    slides: [
      { src: "https://royalty-music-hub-spotlight-preview.onrender.com/assets/royalty-live-performance.webp", alt: "Live music performance", eyebrow: "MUSIC & CULTURE", title: "Feel the sound." },
      { src: "https://royalty-music-hub-spotlight-preview.onrender.com/assets/royalty-music-community.webp", alt: "Music community and artists", eyebrow: "ARTISTS & COMMUNITY", title: "Discover new voices." },
      { src: "https://royalty-music-hub-spotlight-preview.onrender.com/assets/royalty-hero-reference.webp", alt: "Royalty Music Hub creative world", eyebrow: "THE ROYAL SOUND", title: "Your music destination." }
    ]
  },
  "tizibane-social-media-app": {
    slides: [
      { src: "https://tizibane-africa-next.onrender.com/images/connct%20with%20friends.jpg", alt: "Friends connecting on Tizibane", eyebrow: "SOCIAL CONNECTIONS", title: "Bring people together." },
      { src: "https://tizibane-africa-next.onrender.com/images/message%20chats.jpg", alt: "Community messaging and chats", eyebrow: "MESSAGES & MOMENTS", title: "Keep the conversation alive." },
      { src: "https://tizibane-africa-next.onrender.com/images/always%20find%20something%20new.jpg", alt: "Discover something new in the community", eyebrow: "DISCOVER & SHARE", title: "Find your next connection." }
    ]
  },
  "visitme-app": {
    slides: [
      { src: "https://visitme-7sy3.onrender.com/images/visitme-story/community-friends.jpg", alt: "Friends and community", eyebrow: "PEOPLE & PROFILES", title: "Meet your world." },
      { src: "https://visitme-7sy3.onrender.com/images/visitme-story/creative-studio.webp", alt: "Creative studio and collaboration", eyebrow: "CREATIVITY", title: "Show what makes you you." },
      { src: "https://visitme-7sy3.onrender.com/images/visitme-story/fashion-portrait.jpg", alt: "Personal style portrait", eyebrow: "YOUR STORY", title: "Make your profile matter." }
    ]
  },
  "tizibane-business-world": {
    slides: [
      { src: "https://tizibane-africa-new.onrender.com/assets/backgrounds/16-1-victoria-falls-zambia.webp", alt: "Victoria Falls in Zambia", eyebrow: "AFRICAN OPPORTUNITY", title: "Think beyond borders." },
      { src: "https://tizibane-africa-new.onrender.com/assets/backgrounds/03-2-zanzibar-tanzania.webp", alt: "Zanzibar coastline", eyebrow: "BUSINESS & CONNECTIONS", title: "Connect new possibilities." },
      { src: "https://tizibane-africa-new.onrender.com/assets/backgrounds/07-5-cape-town-south-africa.webp", alt: "Cape Town, South Africa", eyebrow: "A WORLD OF POSSIBILITIES", title: "Take your next step." }
    ]
  }
};

// Each platform gets a distinct initial phase; clocks remain independent.
const START_OFFSETS_MS: Record<string, number> = {
  "royalty-music-hub": 0,
  "tizibane-social-media-app": 5_200,
  "visitme-app": 10_800,
  "tizibane-business-world": 16_200
};
const MIN_ROTATION_MS = 6_000;
const MAX_ROTATION_MS = 8_000;
const nextRotationDelay = () => MIN_ROTATION_MS + Math.random() * (MAX_ROTATION_MS - MIN_ROTATION_MS);

export default function PlatformCarousel({ slug, url, name, images = [] }: { slug: string; url: string; name: string; images?: Slide[] }) {
  const defaults = carouselSets[slug];
  const slides = images.length ? images : defaults?.slides ?? [];
  const set = useMemo(() => slides.length ? { slides } : undefined, [slides]);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const node = document.querySelector(`[data-carousel-slug="${slug}"]`);
    if (!node || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "120px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [slug]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);
    const updateVisibility = () => setPageVisible(document.visibilityState === "visible");
    updateMotion();
    updateVisibility();
    media.addEventListener?.("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      media.removeEventListener?.("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!inView || !pageVisible || reducedMotion || !set) return;
    let timer: number;
    let cancelled = false;
    const startOffset = START_OFFSETS_MS[slug] ?? 0;
    const scheduleNext = (delay: number) => {
      timer = window.setTimeout(() => {
        if (cancelled) return;
        setActive((current) => (current + 1) % set.slides.length);
        scheduleNext(nextRotationDelay());
      }, delay);
    };
    scheduleNext(startOffset + nextRotationDelay());
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [inView, pageVisible, reducedMotion, set, slug]);

  useEffect(() => {
    if (!inView || !set) return;
    const next = set.slides[(active + 1) % set.slides.length];
    const image = new window.Image();
    image.src = next.src;
  }, [active, inView, set]);

  if (!set) return null;
  const slide = set.slides[active];
  const move = (direction: -1 | 1) => setActive((current) => (current + direction + set.slides.length) % set.slides.length);

  return (
    <div className="platform-carousel" data-carousel-slug={slug} aria-label={`${name} image carousel`}>
      <a className="carousel-image-link" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name}: ${slide.title}`}>
        <img key={slide.src} className={`carousel-image carousel-image-${slug}`} src={slide.src} alt={slide.alt} loading="lazy" decoding="async" />
        <span className="carousel-shade" />
        <span className="carousel-copy">
          <span className="carousel-eyebrow">{slide.eyebrow}</span>
          <strong>{slide.title}</strong>
          <span className="carousel-cta">EXPLORE PLATFORM ↗</span>
        </span>
      </a>
      <div className="carousel-controls">
        <span className="carousel-count"><b>{String(active + 1).padStart(2, "0")}</b> / {String(set.slides.length).padStart(2, "0")}</span>
        <span className="carousel-progress" aria-hidden="true"><i style={{ width: `${((active + 1) / set.slides.length) * 100}%` }} /></span>
        <div className="carousel-arrows">
          <button type="button" onClick={() => move(-1)} aria-label={`Previous ${name} image`}>‹</button>
          <button type="button" onClick={() => move(1)} aria-label={`Next ${name} image`}>›</button>
        </div>
      </div>
    </div>
  );
}
