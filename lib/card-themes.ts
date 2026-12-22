export type CardTheme = {
  id: string;
  label: string;
  background: string;
  accent: string;
  soft: string;
};

export const CARD_THEMES: CardTheme[] = [
  { id: "royal-plum", label: "Royal plum", background: "#2a1933", accent: "#e7bd70", soft: "#fff0d2" },
  { id: "forest-green", label: "Forest green", background: "#123d35", accent: "#a9d7b9", soft: "#e2f4e7" },
  { id: "midnight-blue", label: "Midnight blue", background: "#172f52", accent: "#9bc9f4", soft: "#e3f1ff" },
  { id: "warm-bronze", label: "Warm bronze", background: "#482b20", accent: "#e9b47a", soft: "#ffead3" },
  { id: "ocean-teal", label: "Ocean teal", background: "#123f49", accent: "#83d5d0", soft: "#e0f7f3" },
  { id: "royal-indigo", label: "Royal indigo", background: "#292653", accent: "#c0b5ff", soft: "#eeebff" },
  { id: "burgundy", label: "Burgundy", background: "#4a1f32", accent: "#f0a9bd", soft: "#ffe8ef" },
  { id: "slate-silver", label: "Slate silver", background: "#303b48", accent: "#c4d2df", soft: "#edf3f8" },
  { id: "emerald", label: "Emerald", background: "#17452f", accent: "#a7dfaa", soft: "#e8f8e9" },
  { id: "copper", label: "Copper", background: "#56301f", accent: "#f0b184", soft: "#fff0e3" },
  { id: "deep-ocean", label: "Deep ocean", background: "#173b61", accent: "#8dc8f0", soft: "#e7f4ff" },
  { id: "aubergine", label: "Aubergine", background: "#392044", accent: "#d9a8e8", soft: "#f8eafd" }
];

export function getCardTheme(id?: string | null): CardTheme {
  return CARD_THEMES.find((theme) => theme.id === id) ?? CARD_THEMES[0];
}
