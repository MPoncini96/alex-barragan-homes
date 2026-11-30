"use client";

import { useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { Honeypot } from "./site-parts";
import site from "../../content/site.json";
import compliance from "../../content/compliance.json";

/**
 * Where leads go. Set `leadEndpoint` in content/compliance.json to the Formspree form URL
 * (https://formspree.io/f/xxxxxxx); Formspree emails each submission to Alex.
 * NEXT_PUBLIC_LEAD_ENDPOINT still overrides it if set at build time.
 */
const ENDPOINT: string = process.env.NEXT_PUBLIC_LEAD_ENDPOINT || (compliance as { leadEndpoint?: string }).leadEndpoint || "";
const AGENT_EMAIL: string = (site as { agent?: { email?: string } }).agent?.email?.replace(/^\[|\]$/g, "") || "";
const AGENT_PHONE: string = (site as { agent?: { phone?: string } }).agent?.phone || "";
const FAIL_TEXT = `Sorry, that didn't go through. Please call or text Alex${AGENT_PHONE && !AGENT_PHONE.startsWith("[") ? ` at ${AGENT_PHONE}` : ""}.`;

type Status = "idle" | "sending" | "done" | "error";

/**
 * Wraps a theme's form markup and posts it to /api/lead (or a configured endpoint).
 * The theme decides the look; this only handles submit and the status line.
 */
export function LeadForm({
  kind,
  theme,
  style,
  children,
  statusStyle,
  doneText = "Thanks! Alex will be in touch shortly.",
}: {
  kind: "contact" | "valuation";
  theme: string;
  style?: CSSProperties;
  children: ReactNode;
  statusStyle?: CSSProperties;
  doneText?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    const { company, ...data } = Object.fromEntries(new FormData(form).entries());
    // Honeypot filled in: almost certainly a bot. Pretend it worked and send nothing.
    if (company) {
      setStatus("done");
      form.reset();
      return;
    }
    const subject = kind === "valuation" ? "Home valuation request" : "New website lead";
    const payload = { ...data, kind, theme, page: window.location.href, _subject: `${subject} — alexbarraganhomes.com`, ...(typeof data.email === "string" && data.email ? { _replyto: data.email } : {}) };

    if (ENDPOINT) {
      try {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(FAIL_TEXT);
        setStatus("done");
        form.reset();
      } catch {
        setStatus("error");
        setError(FAIL_TEXT);
      }
      return;
    }

    // No backend on static hosting: fall back to the visitor's email client.
    try {
      const to = AGENT_EMAIL;
      if (!to) throw new Error(FAIL_TEXT);
      const body = Object.entries(payload)
        .map(([k, v]) => `${k}: ${String(v)}`)
        .join("\n");
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      // Not sent yet: the visitor still has to press send in their email app.
      setStatus("error");
      setError(`Your email app should open with your message. Just press send. No email app? Call or text Alex${AGENT_PHONE && !AGENT_PHONE.startsWith("[") ? ` at ${AGENT_PHONE}` : ""}.`);
    } catch {
      setStatus("error");
      setError(FAIL_TEXT);
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ position: "relative", ...style }}>
      <fieldset disabled={status === "sending"} style={{ display: "contents", border: 0, margin: 0, padding: 0 }}>
        {children}
      </fieldset>
      <Honeypot />
      {status !== "idle" && (
        <p
          role="status"
          style={{ flexBasis: "100%", gridColumn: "1 / -1", margin: "4px 0 0", fontSize: 15, ...statusStyle }}
        >
          {status === "sending" ? "Sending..." : status === "done" ? doneText : error}
        </p>
      )}
    </form>
  );
}