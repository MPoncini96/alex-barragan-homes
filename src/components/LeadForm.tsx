"use client";

import { useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { Honeypot } from "./site-parts";

type Status = "idle" | "sending" | "done" | "error";

/**
 * Wraps a theme's form markup and posts it to /api/lead.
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
    if (window.location.pathname.startsWith("/admin")) {
      setStatus("error");
      setError("Preview only. Forms work on the live site.");
      return;
    }
    setStatus("sending");
    setError("");
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind, theme, page: window.location.href }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please call or text instead.");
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
          {status === "sending" ? "Sending…" : status === "done" ? doneText : error}
        </p>
      )}
    </form>
  );
}
