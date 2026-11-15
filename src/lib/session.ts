import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import type { Role } from "./types";

export const SESSION_COOKIE = "abh_session";
const SESSION_DAYS = 30;

function secret(): string | null {
  const s = process.env.SESSION_SECRET;
  if (s && s.length >= 16) return s;
  if (process.env.NODE_ENV !== "production") return "dev-only-session-secret-change-me";
  return null;
}

function sign(payload: string, key: string) {
  return createHmac("sha256", key).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

/** Which role (if any) a password unlocks. */
export function roleForPassword(password: string): Role | null {
  const admin = process.env.ADMIN_PASSWORD;
  const editor = process.env.EDITOR_PASSWORD;
  if (admin && safeEqual(password, admin)) return "admin";
  if (editor && safeEqual(password, editor)) return "editor";
  return null;
}

export function configProblem(): string | null {
  if (!process.env.ADMIN_PASSWORD && !process.env.EDITOR_PASSWORD)
    return "No portal passwords are set. Add ADMIN_PASSWORD and EDITOR_PASSWORD in Vercel → Settings → Environment Variables.";
  if (!secret()) return "SESSION_SECRET is missing (needs 16+ characters).";
  return null;
}

export function createSessionValue(role: Role): string | null {
  const key = secret();
  if (!key) return null;
  const exp = Date.now() + SESSION_DAYS * 86400_000;
  const payload = `${role}.${exp}`;
  return `${payload}.${sign(payload, key)}`;
}

export const sessionMaxAge = SESSION_DAYS * 86400;

export async function getRole(): Promise<Role | null> {
  const raw = (await cookies()).get(SESSION_COOKIE)?.value;
  const key = secret();
  if (!raw || !key) return null;
  const [role, exp, sig] = raw.split(".");
  if (!role || !exp || !sig) return null;
  if (!safeEqual(sig, sign(`${role}.${exp}`, key))) return null;
  if (Number(exp) < Date.now()) return null;
  return role === "admin" || role === "editor" ? role : null;
}
