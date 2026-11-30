import type { CSSProperties } from "react";
import type { Settings } from "@/lib/types";
import { fit, telHref } from "./site-parts";

/**
 * "Open houses near Manteca": one card per city, linking to Intero's own open-house
 * search for that city (opens in a new tab). We link rather than copy listings:
 * showing MLS listings on Alex's site requires an IDX feed (see ADMIN.md).
 */
export const interoOpenHousesUrl = (city: string) =>
  `https://www.intero.com/realestate/search/city/${encodeURIComponent(city.trim().replace(/\s+/g, "-"))}/CA/open-houses`;

export function OpenHouses({
  s,
  h2,
  radius = 0,
  wrapWidth = 1280,
  padTop = 0,
}: {
  s: Settings;
  h2?: CSSProperties;
  radius?: number;
  wrapWidth?: number;
  padTop?: number;
}) {
  const oh = s.openHouses;
  if (!oh?.enabled || !oh.cities?.length) return null;
  const line = "1px solid var(--line, rgba(127,127,127,.35))";

  return (
    <section id="open-houses" style={{ maxWidth: wrapWidth, margin: "0 auto", padding: `${padTop}px 32px 112px`, boxSizing: "border-box" }}>
      <h2 style={{ margin: 0, fontSize: 44, lineHeight: 1.1, ...h2 }}>{oh.title}</h2>
      {oh.intro && <p style={{ margin: "20px 0 40px", maxWidth: 640, fontSize: 17, lineHeight: 1.6, color: "var(--muted)" }}>{oh.intro}</p>}
      <div style={{ display: "grid", gridTemplateColumns: fit(150), gap: 12 }}>
        {oh.cities.map((c) => (
          <a
            key={c.name}
            href={interoOpenHousesUrl(c.name)}
            target="_blank"
            rel="noopener"
            className="oh-card"
            style={{ display: "flex", flexDirection: "column", gap: 6, padding: "18px 20px", border: line, borderRadius: radius, textDecoration: "none", color: "inherit" }}
          >
            <span style={{ fontSize: 18, fontWeight: 500, lineHeight: 1.25 }}>{c.name}</span>
            <span style={{ fontSize: 13, color: "var(--muted)", whiteSpace: "nowrap" }}>
              {Number(c.miles) > 0 ? `${c.miles} mi` : "Home base"} <span style={{ color: "var(--accent)" }}>↗</span>
            </span>
          </a>
        ))}
      </div>
      <p style={{ margin: "28px 0 0", fontSize: 14, color: "var(--muted)" }}>
        Listings open on Intero.com. Want a private showing instead?{" "}
        <a href={telHref(s.agent.phone)} style={{ color: "var(--accent)", fontWeight: 600 }}>Call or text Alex</a>
        {" · "}
        <a href="#contact" style={{ color: "var(--accent)", fontWeight: 600 }}>Send a message</a>
      </p>
    </section>
  );
}
