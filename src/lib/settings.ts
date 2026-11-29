import "server-only";
import { DEFAULT_SETTINGS } from "./defaults";
import { readLatest } from "./storage";
import type { Settings } from "./types";

export const SETTINGS_TAG = "site-settings";

/** Published settings for the public site. (Static export: baked at build time.) */
export async function getPublishedSettings(): Promise<Settings> {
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
