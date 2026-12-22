import type { ReactNode } from "react";

type SocialItem = {
  name: string;
  href: string;
  className: string;
  external?: boolean;
  icon: ReactNode;
};

const socials: SocialItem[] = [
  { name: "YouTube", href: "https://youtube.com/@samshanemusicworld6626?si=2AiQqinGiDzZXxQX", className: "youtube", external: true, icon: <><rect x="3" y="7" width="18" height="10" rx="3.2" fill="currentColor" /><path d="m10 9.6 5 2.4-5 2.4z" fill="#fff" /></> },
  { name: "Gmail", href: "mailto:samryt26@gmail.com", className: "gmail", icon: <><path d="M3.5 7.2 12 13.5l8.5-6.3" fill="none" stroke="#EA4335" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" /><path d="M4 6.8v10.4M20 6.8v10.4" fill="none" stroke="#4285F4" strokeWidth="2.7" strokeLinecap="round" /><path d="M4 17.2h4.1M15.9 17.2H20" fill="none" stroke="#34A853" strokeWidth="2.7" strokeLinecap="round" /><path d="M3.8 7.1 12 13.2l8.2-6.1" fill="none" stroke="#FBBC04" strokeWidth="1.1" /></> },
  { name: "Facebook", href: "https://www.facebook.com/share/19Rz2LxXCP/", className: "facebook", external: true, icon: <path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.2V13H10v8z" fill="currentColor" /> },
  { name: "WhatsApp", href: "https://wa.me/260769614559", className: "whatsapp", external: true, icon: <><path d="M12 3.3a8.4 8.4 0 0 0-7.2 12.7L4 20.2l4.3-1.1A8.4 8.4 0 1 0 12 3.3Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M9 8.2c-.3-.6-.6-.6-.9-.6h-.7c-.2 0-.6.1-.8.5-.3.3-1 1-1 2.3s1 2.7 1.1 2.9c.2.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7s1.6-.7 1.8-1.3.2-1.1.1-1.2-.3-.2-.7-.4l-1.9-.9c-.3-.1-.5-.2-.7.2l-.8 1c-.2.2-.4.3-.7.1a7.4 7.4 0 0 1-2.2-1.4 8.4 8.4 0 0 1-1.5-1.9c-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6z" fill="currentColor" transform="translate(3.4 1.2) scale(.78)" /></> },
  { name: "Instagram", href: "https://instagram.com/55samroyalty2024?utm_source=qr&rpxt=d2RxdWY5dzczY3hx", className: "instagram", external: true, icon: <><rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="3.7" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.8" r="1.1" fill="currentColor" /></> },
  { name: "Pinterest", href: "https://www.pinterest.com/samryt26/2025/?invite_code=af82dc0bb0e044c6b1038411d329fd98&sender=1109926408072973331", className: "pinterest", external: true, icon: <path d="M12.2 3.1c-5.1 0-7.7 3.6-7.7 6.7 0 1.8.7 3.5 2.2 4.1.2.1.4 0 .5-.2l.2-.9c.1-.3.1-.4-.2-.7-.4-.5-.7-1.1-.7-2.1 0-2.7 2-5.1 5.2-5.1 2.8 0 4.3 1.7 4.3 4 0 3-1.3 5.6-3.3 5.6-1.1 0-1.9-.9-1.6-2l.7-2.8c.3-1.2.1-2.2-1-2.2-.9 0-1.7 1-1.7 2.4 0 .9.3 1.5.3 1.5l-1.2 5.1c-.4 1.5-.1 3.3 0 3.5.1.1.2.1.3 0 .2-.3 1.3-1.6 1.7-3.1l.7-2.7c.4.8 1.5 1.5 2.7 1.5 3.6 0 6-3.3 6-7.7 0-3.3-2.8-6.4-7.4-6.4Z" fill="currentColor" /> },
  { name: "TikTok", href: "https://www.tiktok.com/@samshane10?is_from_webapp=1&sender_device=pc", className: "tiktok", external: true, icon: <path d="M14.1 3h3c.2 1.8 1.2 3.4 3 4.2v3a9 9 0 0 1-3-.9v6.1a6.4 6.4 0 1 1-6.4-6.4c.4 0 .8 0 1.2.1v3.2a3.3 3.3 0 1 0 2.2 3.1V3Z" fill="currentColor" /> },
];

export default function SocialLinks() {
  return <nav className="royalty-social" aria-label="Royalty social media and contact">
    {socials.map((item) => <a
      key={item.name}
      className={`royalty-social-link ${item.className}`}
      href={item.href}
      aria-label={item.name}
      title={item.name}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{item.icon}</svg>
    </a>)}
  </nav>;
}
