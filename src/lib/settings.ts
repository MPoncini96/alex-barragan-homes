import { normalizeSettings } from "./defaults";
import type { Settings } from "./types";
import site from "../../content/site.json";
import compliance from "../../content/compliance.json";

/**
 * Site content lives in the repo and is baked in at build time (static export / GitHub Pages).
 *  - content/site.json       — edited by Alex through the CMS at /admin
 *  - content/compliance.json — admin-only (licensing, brokerage, team stats); edit in code, not exposed in the CMS
 * Saving in the CMS commits to main, which triggers the Pages workflow and redeploys.
 */

const blank = (v: unknown) => (typeof v === "string" && v.trim() ? v : null);

function clean(raw: Record<string, unknown>): Record<string, unknown> {
  const r = { ...raw } as Record<string, any>;
  // The CMS writes "" for a cleared image; the themes expect null (shows a placeholder).
  if (r.photos) r.photos = Object.fromEntries(Object.entries(r.photos).map(([k, v]) => [k, blank(v)]));
  for (const key of ["listings", "areas", "reviews"] as const) {
    if (Array.isArray(r[key])) {
      r[key] = r[key].map((item: any, i: number) => ({
        ...item,
        id: item?.id || `${key[0]}${i + 1}`,
        ...("photo" in (item ?? {}) ? { photo: blank(item.photo) } : {}),
      }));
    }
  }
  // Drop empty color strings so the theme default applies.
  if (r.colors) {
    r.colors = Object.fromEntries(
      Object.entries(r.colors).map(([t, c]) => [t, Object.fromEntries(Object.entries((c as object) ?? {}).filter(([, v]) => blank(v)))]),
    );
  }
  return r;
}

/** Published settings for the public site. */
export async function getPublishedSettings(): Promise<Settings> {
  return normalizeSettings({
    ...clean(site as Record<string, unknown>),
    compliance,
    versionId: "repo",
    updatedAt: "",
    updatedBy: "",
  });
}
