import type { ComponentType } from "react";
import type { Settings, ThemeId } from "@/lib/types";
import Noir from "./Noir";
import Gallery from "./Gallery";
import Estate from "./Estate";
import Statement from "./Statement";
import Valley from "./Valley";
import Story from "./Story";

export const THEME_COMPONENTS: Record<ThemeId, ComponentType<{ s: Settings }>> = {
  noir: Noir,
  gallery: Gallery,
  estate: Estate,
  statement: Statement,
  valley: Valley,
  story: Story,
};

export function SiteRenderer({ s, theme }: { s: Settings; theme?: ThemeId }) {
  const Theme = THEME_COMPONENTS[theme ?? s.theme] ?? Noir;
  return <Theme s={s} />;
}
