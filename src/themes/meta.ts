import type { Settings, ThemeId } from "@/lib/types";

export type ColorKey = { key: string; label: string; default: string; options?: string[] };

export type ThemeMeta = {
  id: ThemeId;
  name: string;
  tagline: string;
  fontsHref: string;
  colors: ColorKey[];
};

const gf = (families: string) => `https://fonts.googleapis.com/css2?${families}&display=swap`;

export const THEMES: Record<ThemeId, ThemeMeta> = {
  noir: {
    id: "noir",
    name: "Noir",
    tagline: "Dark, cinematic, gold accents. Full-bleed hero photo.",
    fontsHref: gf("family=Cormorant+Garamond:wght@400;500;600&family=Jost:wght@300;400;500"),
    colors: [
      { key: "accent", label: "Accent", default: "#C9A96E", options: ["#C9A96E", "#D4D4D4", "#B88A6A", "#8FA7B8"] },
      { key: "ground", label: "Background", default: "#111111", options: ["#111111", "#0F1A24", "#1A1714"] },
      { key: "panel", label: "Panel", default: "#1A1918", options: ["#1A1918", "#16222E", "#221E1A"] },
      { key: "ink", label: "Text", default: "#F4F1EC" },
      { key: "muted", label: "Secondary text", default: "#ABA49A" },
    ],
  },
  gallery: {
    id: "gallery",
    name: "Gallery",
    tagline: "Bright, minimal, search-first. Lets the photos do the talking.",
    fontsHref: gf("family=Hanken+Grotesk:wght@300;400;500;600;700"),
    colors: [
      { key: "accent", label: "Accent", default: "#111111", options: ["#111111", "#1F3A5F", "#2F5D50", "#8A4B2A"] },
      { key: "ground", label: "Background", default: "#FFFFFF", options: ["#FFFFFF", "#FAF8F5"] },
      { key: "panel", label: "Panel", default: "#F5F4F1", options: ["#F5F4F1", "#EEF1F4", "#F3F0EA"] },
      { key: "ink", label: "Text", default: "#111111" },
      { key: "muted", label: "Secondary text", default: "#5C5C5C" },
      { key: "line", label: "Lines", default: "#DDDAD5" },
    ],
  },
  estate: {
    id: "estate",
    name: "Estate",
    tagline: "Classic fine-homes look. Navy and brass, centered serif logo.",
    fontsHref: gf("family=Bodoni+Moda:ital,wght@0,400;0,500;1,400&family=Work+Sans:wght@300;400;500;600"),
    colors: [
      { key: "accent", label: "Accent", default: "#1C2B45", options: ["#1C2B45", "#2E3B2F", "#3B2430", "#222222"] },
      { key: "brass", label: "Brass", default: "#8A6D3B", options: ["#8A6D3B", "#7A5C48", "#5E6B78"] },
      { key: "ground", label: "Background", default: "#FBF9F5", options: ["#FBF9F5", "#FFFFFF"] },
      { key: "panel", label: "Panel", default: "#F1ECE3" },
      { key: "ink", label: "Text", default: "#1C2B45" },
      { key: "muted", label: "Secondary text", default: "#55607A" },
      { key: "line", label: "Lines", default: "#DCD5C8" },
    ],
  },
  statement: {
    id: "statement",
    name: "Statement",
    tagline: "Bold, oversized type with a bright accent. Young and confident.",
    fontsHref: gf("family=Archivo:wght@400;500;600;800;900"),
    colors: [
      { key: "accent", label: "Accent", default: "#F0562A", options: ["#F0562A", "#E8C547", "#7FB7A4", "#9AB0FF"] },
      { key: "ground", label: "Background", default: "#F4F2ED", options: ["#F4F2ED", "#FFFFFF"] },
      { key: "ink", label: "Text", default: "#0E0E0E", options: ["#0E0E0E", "#14213D"] },
      { key: "muted", label: "Secondary text", default: "#55534F" },
    ],
  },
  valley: {
    id: "valley",
    name: "Valley",
    tagline: "Warm and friendly. Olive and clay, rounded shapes, relocation focus.",
    fontsHref: gf("family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500&family=DM+Sans:wght@400;500;600"),
    colors: [
      { key: "accent", label: "Accent", default: "#3F4A33", options: ["#3F4A33", "#2F4858", "#5A3E36", "#2B2A26"] },
      { key: "clay", label: "Clay", default: "#9A4F2E", options: ["#9A4F2E", "#8C6A2F", "#6E5A8A"] },
      { key: "ground", label: "Background", default: "#FAF6EF", options: ["#FAF6EF", "#FFFFFF", "#F4F1EA"] },
      { key: "panel", label: "Panel", default: "#EFE7DA" },
      { key: "ink", label: "Text", default: "#2B2A26" },
      { key: "muted", label: "Secondary text", default: "#5F5B52" },
      { key: "line", label: "Lines", default: "#E2D9CA" },
    ],
  },
  story: {
    id: "story",
    name: "Story",
    tagline: "Cinematic and dark with gold. An entrance screen, a one-line-per-screen story, four 'how' panels.",
    fontsHref: gf("family=Manrope:wght@300;400;500;600;700"),
    colors: [
      { key: "accent", label: "Gold", default: "#D6AE4E", options: ["#D6AE4E", "#E2C27A", "#C9CDD2"] },
      { key: "silver", label: "Silver", default: "#C9CDD2" },
      { key: "ground", label: "Background", default: "#0E0C0A", options: ["#0E0C0A", "#0F1218", "#140F14"] },
      { key: "panel", label: "Panel", default: "#1A1611", options: ["#1A1611", "#161B23", "#1E161D"] },
      { key: "ink", label: "Text", default: "#F3EEE6" },
      { key: "muted", label: "Secondary text", default: "#A79E90" },
    ],
  },
};

const HEX = /^#[0-9a-f]{6}$/i;

export function resolveColors(s: Settings, id: ThemeId): Record<string, string> {
  const overrides = s.colors[id] ?? {};
  const out: Record<string, string> = {};
  for (const c of THEMES[id].colors) {
    const v = overrides[c.key];
    out[c.key] = v && HEX.test(v) ? v : c.default;
  }
  return out;
}

/** CSS custom properties (--accent etc.) for a theme wrapper. */
export function colorVars(s: Settings, id: ThemeId): React.CSSProperties {
  const vars: Record<string, string> = {};
  for (const [k, v] of Object.entries(resolveColors(s, id))) vars[`--${k}`] = v;
  return vars as React.CSSProperties;
}
