"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { DEFAULT_SETTINGS, normalizeSettings } from "@/lib/defaults";
import { SETTINGS_TAG } from "@/lib/settings";
import { listVersions, readLatest, readVersion, usingBlob, writeSnapshot } from "@/lib/storage";
import {
  SESSION_COOKIE,
  configProblem,
  createSessionValue,
  getRole,
  roleForPassword,
  sessionMaxAge,
} from "@/lib/session";
import { isThemeId, type Settings, type VersionInfo } from "@/lib/types";

type Result<T> = { ok: true; data: T } | { ok: false; error: string };

function storageProblem(): string | null {
  if (!usingBlob() && process.env.VERCEL)
    return "Photo and settings storage isn't connected yet. In Vercel, open the project → Storage → create a Blob store (public) and connect it, then redeploy.";
  return null;
}

export async function loginAction(_prev: string | null, form: FormData): Promise<string | null> {
  const problem = configProblem();
  if (problem) return problem;
  const role = roleForPassword(String(form.get("password") ?? ""));
  if (!role) return "That password didn't work.";
  const value = createSessionValue(role);
  if (!value) return "Session secret missing.";
  (await cookies()).set(SESSION_COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: sessionMaxAge,
  });
  redirect("/admin");
}

export async function logoutAction() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin");
}

export async function saveSettingsAction(draft: Settings): Promise<Result<Settings>> {
  const role = await getRole();
  if (!role) return { ok: false, error: "You've been signed out. Refresh and sign in again." };
  const sp = storageProblem();
  if (sp) return { ok: false, error: sp };

  try {
    const current = (await readLatest()) ?? DEFAULT_SETTINGS;
    const next = normalizeSettings(draft);
    if (!isThemeId(next.theme)) next.theme = current.theme;
    // Licensing, brokerage and team-stat fields are admin-only.
    if (role !== "admin") next.compliance = current.compliance;
    next.updatedBy = role === "admin" ? "Admin (Matthew)" : "Alex";
    const saved = await writeSnapshot(next);
    updateTag(SETTINGS_TAG);
    return { ok: true, data: saved };
  } catch (err) {
    console.error("[admin] save failed", err);
    return { ok: false, error: "Saving failed. Try again in a moment." };
  }
}

export async function listVersionsAction(): Promise<Result<VersionInfo[]>> {
  if ((await getRole()) !== "admin") return { ok: false, error: "Admins only." };
  try {
    return { ok: true, data: await listVersions() };
  } catch {
    return { ok: false, error: "Couldn't load history." };
  }
}

export async function restoreVersionAction(id: string): Promise<Result<Settings>> {
  if ((await getRole()) !== "admin") return { ok: false, error: "Admins only." };
  const old = await readVersion(id);
  if (!old) return { ok: false, error: "That version no longer exists." };
  const saved = await writeSnapshot({ ...old, updatedBy: `Admin (restored ${id})` });
  updateTag(SETTINGS_TAG);
  return { ok: true, data: saved };
}
