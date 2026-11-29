"use client";

import { useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { Honeypot } from "./site-parts";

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
    const data = Object.fromEntries(new FormData(form).entries());
    const payload = { ...data, kind, theme, page: window.location.href };

    const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || "Something went wrong. Please call or text instead.");
        setStatus("done");
        form.reset();
      } catch (err) {
        setStatus("error");
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
      return;
    }

    // No backend on static hosting: fall back to the visitor's email client.
    try {
      const to = "alex@alexbarraganhomes.com";
      const subject = kind === "valuation" ? "Home valuation request" : "Website lead";
      const body = Object.entries(payload)
        .map(([k, v]) => `${k}: ${String(v)}`)
        .join("\n");
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("done");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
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