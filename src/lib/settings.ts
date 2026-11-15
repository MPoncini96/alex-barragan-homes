import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { DEFAULT_SETTINGS } from "./defaults";
import { readLatest } from "./storage";
import type { Settings } from "./types";

export const SETTINGS_TAG = "site-settings";

/** Published settings for the public site. Cached; refreshed when the portal saves. */
export async function getPublishedSettings(): Promise<Settings> {
  "use cache";
  cacheTag(SETTINGS_TAG);
  cacheLife("max");
  try {
    return (await readLatest()) ?? DEFAULT_SETTINGS;
  } catch (err) {
    console.error("[settings] falling back to defaults:", err);
    return DEFAULT_SETTINGS;
  }
}

/** Uncached read for the admin portal. */
export async function getLatestSettingsFresh(): Promise<Settings> {
  return (await readLatest()) ?? DEFAULT_SETTINGS;
}
