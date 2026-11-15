import { NextResponse } from "next/server";

/**
 * Receives website form submissions and emails them to Alex via Resend.
 * Env: RESEND_API_KEY, LEAD_TO_EMAIL (comma-separated), LEAD_FROM_EMAIL.
 * Text-message alerts (Twilio) can be added here later.
 */
const FIELDS: Record<string, string> = {
  name: "Name",
  firstName: "First name",
  lastName: "Last name",
  email: "Email",
  phone: "Phone",
  contact: "Email or phone",
  intent: "Looking to",
  address: "Property address",
  message: "Message",
};

const clean = (v: unknown, max = 2000) =>
  typeof v === "string" ? v.replace(/\s+$/g, "").slice(0, max) : "";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden "company" field. Pretend success.
  if (clean(body.company)) return NextResponse.json({ ok: true });

  const lead: Record<string, string> = {};
  for (const k of Object.keys(FIELDS)) {
    const v = clean(body[k]).trim();
    if (v) lead[k] = v;
  }
  const kind = body.kind === "valuation" ? "valuation" : "contact";

  if (!lead.email && !lead.phone && !lead.contact) {
    return NextResponse.json({ error: "Please include an email or phone number so Alex can reach you." }, { status: 400 });
  }
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ error: "That email address doesn't look right." }, { status: 400 });
  }

  const who =
    lead.name || [lead.firstName, lead.lastName].filter(Boolean).join(" ") || lead.email || lead.phone || lead.contact;
  const subject = kind === "valuation" ? `New home valuation request: ${lead.address ?? who}` : `New website lead: ${who}`;

  const rows = Object.entries(lead)
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top">${FIELDS[k]}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("");
  const meta = `Form: ${kind} · Design: ${esc(clean(body.theme, 40))} · ${esc(clean(body.page, 300))}`;
  const html = `<div style="font:15px/1.5 system-ui,sans-serif;color:#111"><h2 style="margin:0 0 12px">${esc(subject)}</h2><table>${rows}</table><p style="color:#888;font-size:12px;margin-top:20px">${meta}</p></div>`;
  const text = Object.entries(lead).map(([k, v]) => `${FIELDS[k]}: ${v}`).join("\n") + `\n\n${meta}`;

  // Always log, so a lead is never lost even if email isn't set up yet (see Vercel → Logs).
  console.log("[lead]", JSON.stringify({ kind, ...lead, theme: body.theme }));

  const apiKey = process.env.RESEND_API_KEY;
  const to = (process.env.LEAD_TO_EMAIL || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!apiKey || !to.length) {
    console.warn("[lead] RESEND_API_KEY / LEAD_TO_EMAIL not set; lead only logged.");
    return NextResponse.json({ ok: true, emailed: false });
  }

  const replyTo = lead.email || (lead.contact?.includes("@") ? lead.contact : undefined);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEAD_FROM_EMAIL || "Alex Barragan Homes <onboarding@resend.dev>",
      to,
      subject,
      html,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!res.ok) {
    console.error("[lead] Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "Couldn't send right now. Please call or text instead." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, emailed: true });
}
