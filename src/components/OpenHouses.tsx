import type { CSSProperties } from "react";
import type { Settings } from "@/lib/types";
import { fit, telHref } from "./site-parts";
import feed from "../../content/open-houses.json";

/**
 * "Open houses near Manteca".
 * Listings come from content/open-houses.json, refreshed from Intero's city open-house pages by
 * scripts/fetch-open-houses.mjs in the GitHub Pages workflow (every 6 hours). If that feed is empty
 * (Intero blocked the fetch, or nothing is scheduled) the section falls back to city links.
 */

type Home = {
  id: string;
  url: string;
  address: string;
  city: string;
  zip?: string;
  price: string;
  type?: string;
  beds: string;
  baths: string;
  sqft: string;
  photo: string | null;
  start: string;
  end: string;
  miles?: number;
};

const MAX_HOMES = 12;

export const interoOpenHousesUrl = (city: string) =>
  `https://www.intero.com/realestate/search/city/${encodeURIComponent(city.trim().replace(/\s+/g, "-"))}/CA/open-houses`;

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Intero gives naive local (Pacific) times like 2026-12-05T10:30:00; format them without timezone math. */
function parts(iso: string) {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!m) return null;
  const [, y, mo, d, h, mi] = m.map(Number);
  const dow = new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
  return { dow, mo, d, h, mi };
}
function clock(h: number, mi: number, withAmPm = true) {
  const h12 = h % 12 || 12;
  return `${h12}${mi ? `:${String(mi).padStart(2, "0")}` : ""}${withAmPm ? (h < 12 ? " AM" : " PM") : ""}`;
}
export function whenLabel(start: string, end: string) {
  const a = parts(start);
  const b = parts(end);
  if (!a) return "";
  const day = `${DAYS[a.dow]}, ${MONTHS[a.mo - 1]} ${a.d}`;
  if (!b) return `${day} · ${clock(a.h, a.mi)}`;
  const samePeriod = (a.h < 12) === (b.h < 12);
  return `${day} · ${clock(a.h, a.mi, !samePeriod)}–${clock(b.h, b.mi)}`;
}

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
  const allowed = new Set(oh.cities.map((c) => c.name.toLowerCase()));
  const homes = ((feed as { homes?: Home[] }).homes ?? []).filter((h) => allowed.has(h.city.toLowerCase())).slice(0, MAX_HOMES);
  const fetchedAt = (feed as { fetchedAt?: string | null }).fetchedAt;
  const phone = s.agent.phone;
  const textHref = (h: Home) => {
    const tel = telHref(phone);
    if (!tel.startsWith("tel:")) return "#contact";
    const body = `Hi Alex, I'd like to see the open house at ${h.address}, ${h.city} (${whenLabel(h.start, h.end)}).`;
    return `sms:${tel.slice(4)}?&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="open-houses" style={{ maxWidth: wrapWidth, margin: "0 auto", padding: `${padTop}px 32px 112px`, boxSizing: "border-box" }}>
      <h2 style={{ margin: 0, fontSize: 44, lineHeight: 1.1, ...h2 }}>{oh.title}</h2>
      {oh.intro && <p style={{ margin: "20px 0 40px", maxWidth: 640, fontSize: 17, lineHeight: 1.6, color: "var(--muted)" }}>{oh.intro}</p>}

      {homes.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: fit(270), gap: 20, marginBottom: 40 }}>
          {homes.map((h) => (
            <article key={h.id} style={{ border: line, borderRadius: radius, overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <a href={h.url} target="_blank" rel="noopener" style={{ position: "relative", display: "block", aspectRatio: "16 / 10", background: "var(--panel, rgba(127,127,127,.12))" }}>
                {h.photo && (
                  // Hotlinked from Intero's image CDN; not copied into the repo.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={h.photo} alt={`${h.address}, ${h.city}`} loading="lazy" referrerPolicy="no-referrer" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                )}
                <span style={{ position: "absolute", left: 12, top: 12, background: "var(--accent)", color: "var(--ground, #fff)", padding: "6px 10px", fontSize: 12, fontWeight: 600, borderRadius: radius ? 999 : 0 }}>
                  {whenLabel(h.start, h.end)}
                </span>
              </a>
              <div style={{ padding: "18px 20px 20px", display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
                <b style={{ fontSize: 22, fontWeight: 600 }}>{h.price}</b>
                <span style={{ fontSize: 14, color: "var(--muted)" }}>
                  {[h.beds && `${h.beds} bd`, h.baths && `${h.baths} ba`, h.sqft && `${h.sqft} sqft`].filter(Boolean).join(" · ")}
                </span>
                <span style={{ fontSize: 15 }}>{h.address}</span>
                <span style={{ fontSize: 14, color: "var(--muted)" }}>
                  {h.city}
                  {typeof h.miles === "number" && h.miles > 0 ? ` · ${h.miles} mi from Manteca` : ""}
                </span>
                <div style={{ display: "flex", gap: 16, marginTop: "auto", paddingTop: 14, fontSize: 14, fontWeight: 600 }}>
                  <a href={h.url} target="_blank" rel="noopener" style={{ color: "var(--accent)" }}>Details ↗</a>
                  <a href={textHref(h)} style={{ color: "var(--accent)" }}>Go with Alex</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <p style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 600 }}>{homes.length ? "Browse open houses by city" : "Pick a city to see this week's open houses"}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {oh.cities.map((c) => (
          <a
            key={c.name}
            href={interoOpenHousesUrl(c.name)}
            target="_blank"
            rel="noopener"
            className="oh-card"
            style={{ padding: "10px 16px", border: line, borderRadius: radius ? 999 : 0, textDecoration: "none", color: "inherit", fontSize: 15 }}
          >
            {c.name} <span style={{ fontSize: 12, color: "var(--muted)" }}>{Number(c.miles) > 0 ? `${c.miles} mi` : "home"}</span>
          </a>
        ))}
      </div>

      <p style={{ margin: "28px 0 0", fontSize: 14, color: "var(--muted)" }}>
        Want a private showing instead?{" "}
        <a href={telHref(phone)} style={{ color: "var(--accent)", fontWeight: 600 }}>Call or text Alex</a>
        {" · "}
        <a href="#contact" style={{ color: "var(--accent)", fontWeight: 600 }}>Send a message</a>
      </p>
      {homes.length > 0 && (
        <p style={{ margin: "16px 0 0", maxWidth: 820, fontSize: 12, lineHeight: 1.5, color: "var(--muted)" }}>
          {s.compliance.openHouseDisclaimer}
          {fetchedAt ? ` Updated ${new Date(fetchedAt).toLocaleString("en-US", { timeZone: "America/Los_Angeles", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })} PT.` : ""}
        </p>
      )}
    </section>
  );
}
