export type PortfolioProject = {
  id: string; slug: string; name: string; description: string; url: string;
  category: string; sort_order: number; is_active?: boolean; card_theme?: string | null; logo_url?: string | null; carousel_images?: Array<{src:string;alt:string;title:string;eyebrow:string}>;
};
export const defaultProjects: PortfolioProject[] = [
  { id: "royalty-music-hub", slug: "royalty-music-hub", name: "ROYALTY MUSIC HUB", description: "Music, artists and community.", url: "https://royalty-music-hub-spotlight-preview.onrender.com", category: "Music & Culture", sort_order: 0, card_theme: "royal-plum" },
  { id: "tizibane-social-media-app", slug: "tizibane-social-media-app", name: "TIZIBANE SOCIAL MEDIA APP", description: "Social networking and digital connections.", url: "https://tizibane-africa-next.onrender.com", category: "Social", sort_order: 1, card_theme: "forest-green" },
  { id: "visitme-app", slug: "visitme-app", name: "VISITME APP", description: "Profiles, people and connections.", url: "https://visitme-7sy3.onrender.com", category: "People & Profiles", sort_order: 2, card_theme: "midnight-blue" },
  { id: "tizibane-business-connect", slug: "tizibane-business-world", name: "TIZIBANE BUSINESS CONNECT", description: "A World of Business Possibilities.", url: "https://www.tizibane.com/#", category: "Business", sort_order: 3, card_theme: "warm-bronze" }
];
