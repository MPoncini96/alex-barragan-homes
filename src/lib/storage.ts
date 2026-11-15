import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { put, list, del } from "@vercel/blob";
import { normalizeSettings } from "./defaults";
import type { Settings, VersionInfo } from "./types";

/**
 * Settings are saved as immutable snapshots: settings/v-<timestamp>.json.
 * The newest snapshot is the live site; older ones are the undo history.
 *
 * In production this uses Vercel Blob (BLOB_READ_WRITE_TOKEN).
 * Without a token (local dev) it falls back to the .data/ folder and public/uploads/.
 */
const KEEP_VERSIONS = 50;
const PREFIX = "settings/";
const LOCAL_DIR = path.join(process.cwd(), ".data", "settings");
const LOCAL_UPLOADS = path.join(process.cwd(), "public", "uploads");

export const usingBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

function versionIdFromPath(p: string) {
  return path.basename(p, ".json");
}

async function listSnapshots(): Promise<{ id: string; url: string }[]> {
  if (usingBlob()) {
    const out: { id: string; url: string }[] = [];
    let cursor: string | undefined;
    do {
      const res = await list({ prefix: PREFIX, cursor, limit: 1000 });
      for (const b of res.blobs) out.push({ id: versionIdFromPath(b.pathname), url: b.url });
      cursor = res.hasMore ? res.cursor : undefined;
    } while (cursor);
    return out.sort((a, b) => b.id.localeCompare(a.id));
  }
  try {
    const files = await fs.readdir(LOCAL_DIR);
    return files
      .filter((f) => f.endsWith(".json"))
      .map((f) => ({ id: versionIdFromPath(f), url: path.join(LOCAL_DIR, f) }))
      .sort((a, b) => b.id.localeCompare(a.id));
  } catch {
    return [];
  }
}

async function readSnapshot(url: string): Promise<Settings> {
  if (usingBlob()) {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(`Could not read settings (${res.status})`);
    return normalizeSettings(await res.json());
  }
  return normalizeSettings(JSON.parse(await fs.readFile(url, "utf8")));
}

/** Newest saved settings, or null if nothing has been saved yet. */
export async function readLatest(): Promise<Settings | null> {
  const snaps = await listSnapshots();
  if (!snaps.length) return null;
  return readSnapshot(snaps[0].url);
}

export async function readVersion(id: string): Promise<Settings | null> {
  const snap = (await listSnapshots()).find((s) => s.id === id);
  return snap ? readSnapshot(snap.url) : null;
}

export async function listVersions(): Promise<VersionInfo[]> {
  const snaps = (await listSnapshots()).slice(0, 20);
  const infos = await Promise.all(
    snaps.map(async (s) => {
      try {
        const v = await readSnapshot(s.url);
        return { id: s.id, updatedAt: v.updatedAt, updatedBy: v.updatedBy, theme: v.theme };
      } catch {
        return null;
      }
    }),
  );
  return infos.filter((v): v is VersionInfo => v !== null);
}

export async function writeSnapshot(settings: Settings): Promise<Settings> {
  const id = `v-${Date.now()}`;
  const toSave: Settings = { ...settings, versionId: id, updatedAt: new Date().toISOString() };
  const body = JSON.stringify(toSave, null, 2);

  if (usingBlob()) {
    await put(`${PREFIX}${id}.json`, body, {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
    });
  } else {
    await fs.mkdir(LOCAL_DIR, { recursive: true });
    await fs.writeFile(path.join(LOCAL_DIR, `${id}.json`), body);
  }

  // Trim old history.
  const snaps = await listSnapshots();
  const stale = snaps.slice(KEEP_VERSIONS);
  if (stale.length) {
    if (usingBlob()) await del(stale.map((s) => s.url));
    else await Promise.all(stale.map((s) => fs.unlink(s.url).catch(() => {})));
  }
  return toSave;
}

export async function savePhoto(file: File, slot: string): Promise<string> {
  const safeSlot = slot.replace(/[^a-z0-9-]/gi, "").slice(0, 40) || "photo";
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const name = `${safeSlot}-${Date.now()}.${ext}`;

  if (usingBlob()) {
    const blob = await put(`photos/${name}`, file, {
      access: "public",
      contentType: file.type || "image/jpeg",
      addRandomSuffix: true,
    });
    return blob.url;
  }
  await fs.mkdir(LOCAL_UPLOADS, { recursive: true });
  await fs.writeFile(path.join(LOCAL_UPLOADS, name), Buffer.from(await file.arrayBuffer()));
  return `/uploads/${name}`;
}
