import type { CSSProperties } from "react";
import type { Settings } from "@/lib/types";
import { LeadForm } from "@/components/LeadForm";
import { OpenHouses } from "@/components/OpenHouses";
import { Logo, Ph, ThemeFonts, fit, mailHref, telHref } from "@/components/site-parts";
import { isPlaceholder } from "@/lib/defaults";
import { THEMES, colorVars } from "./meta";

const font = "Archivo, sans-serif";
const wrap: CSSProperties = { maxWidth: 1400, margin: "0 auto", padding: "0 32px", boxSizing: "border-box" };
const huge: CSSProperties = { margin: 0, fontWeight: 900, lineHeight: 0.9, letterSpacing: "-.05em", textTransform: "uppercase" };
const label: CSSProperties = { display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em" };
const field: CSSProperties = { border: 0, borderBottom: "3px solid var(--ink)", padding: "12px 0", background: "transparent", color: "var(--ink)" };
const Dot = () => <span style={{ color: "var(--accent)" }}>.</span>;

export default function Statement({ s }: { s: Settings }) {
  const { agent: a, compliance: c, photos: p } = s;
  const [first, ...lastParts] = a.name.split(" ");
  const review = s.reviews[0];
  const broker = c.brokerageName.replace(/ Services$/, "");

  return (
    <div className="t-statement" style={{ ...colorVars(s, "statement"), background: "var(--ground)", color: "var(--ink)", fontFamily: font }}>
      <ThemeFonts href={THEMES.statement.fontsHref} />

      <header style={{ ...wrap, padding: "24px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
        <a href="#top" aria-label={a.name} style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", fontWeight: 900, fontSize: 20, letterSpacing: "-.01em" }}><Logo height={40} /><span>{a.name}<Dot /></span></a>
        <nav style={{ display: "flex", flexWrap: "wrap", gap: 28, fontSize: 15, fontWeight: 600 }}>
          <a href={c.teamUrl} style={{ textDecoration: "none" }}>Homes</a>
          <a href="#work" style={{ textDecoration: "none" }}>Buy</a>
          <a href="#work" style={{ textDecoration: "none" }}>Sell</a>
          <a href="#open-houses" style={{ textDecoration: "none" }}>Open Houses</a>
          <a href="#about" style={{ textDecoration: "none" }}>Alex</a>
        </nav>
        <a href="#contact" style={{ background: "var(--ink)", color: "var(--ground)", padding: "13px 22px", fontSize: 15, fontWeight: 600, textDecoration: "none" }}>Book a call</a>
      </header>

      <section id="top" style={{ ...wrap, paddingTop: 40 }}>
        <h1 style={{ ...huge, fontSize: "clamp(56px, 12.5vw, 196px)", lineHeight: 0.86, letterSpacing: "-.055em" }}>
          {first}<br />{lastParts.join(" ")}<Dot />
        </h1>
        <div style={{ marginTop: 40, display: "grid", gridTemplateColumns: fit(320), gap: 24, alignItems: "end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 28, paddingBottom: 8 }}>
            <p style={{ margin: 0, fontSize: 26, lineHeight: 1.3, fontWeight: 500, maxWidth: 420 }}>New-agent hustle. Twenty years of {c.teamName} behind it. Se habla español.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a href="#value" style={{ background: "var(--accent)", color: "#0E0E0E", padding: "18px 26px", fontSize: 16, fontWeight: 800, textDecoration: "none" }}>Price my home →</a>
              <a href={c.teamUrl} style={{ border: "2px solid var(--ink)", padding: "16px 24px", fontSize: 16, fontWeight: 800, textDecoration: "none" }}>Browse homes</a>
            </div>
          </div>
          <Ph src={p.hero} label="Hero photo · wide exterior · 2400×1200" alt="Featured home exterior" style={{ gridColumn: "span 2", minHeight: 560 }} className="st-hero" />
        </div>
      </section>

      <section style={{ marginTop: 80, background: "var(--ink)", color: "var(--ground)", overflow: "hidden" }}>
        <p style={{ margin: 0, padding: "28px 32px", whiteSpace: "nowrap", fontSize: 40, fontWeight: 800, letterSpacing: "-.02em", textTransform: "uppercase" }}>
          {["Tracy", "Mountain House", "Lathrop", "Manteca", "Tracy Hills", "Ellis"].map((n, i) => (
            <span key={n}>{i > 0 && <span style={{ color: "var(--accent)" }}> ✦ </span>}{n}</span>
          ))}
        </p>
      </section>

      <section style={{ ...wrap, padding: "112px 32px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 20, marginBottom: 48 }}>
          <h2 style={{ ...huge, fontSize: "clamp(48px, 7vw, 104px)" }}>On the<br />market</h2>
          <a href={c.teamUrl} style={{ fontSize: 17, fontWeight: 700 }}>All {c.teamName} listings →</a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: fit(300), gap: 24 }}>
          {s.listings.slice(0, 3).map((l, i) => (
            <a key={l.id} href={l.url || c.teamUrl} style={{ borderTop: "3px solid var(--ink)", paddingTop: 18, textDecoration: "none" }}>
              <p style={{ margin: "0 0 16px", fontSize: 64, fontWeight: 900, letterSpacing: "-.04em", lineHeight: 1 }}>0{i + 1}</p>
              <Ph src={l.photo} label={`Listing photo ${i + 1}`} alt={l.address} style={{ aspectRatio: "4 / 5" }} />
              <h3 style={{ margin: "18px 0 4px", fontSize: 26, fontWeight: 800, letterSpacing: "-.02em" }}>{l.status === "Sold" ? `Sold · ${l.price}` : l.price}</h3>
              <p style={{ margin: 0, fontSize: 16, color: "var(--muted)" }}>{l.address} · {l.area} · {l.beds} bd / {l.baths} ba</p>
            </a>
          ))}
        </div>
        <p style={{ margin: "28px 0 0", fontSize: 14, fontWeight: 600, color: "var(--muted)" }}>{c.listingDisclaimer}</p>
      </section>

      <section id="work" style={{ background: "var(--ink)", color: "var(--ground)" }}>
        <div style={{ ...wrap, padding: "112px 32px", display: "grid", gridTemplateColumns: fit(380), gap: 64 }}>
          {[
            ["Buy", "Get to new listings first, tour on your schedule, and write offers that actually win.", "#contact", "Start house hunting →"],
            ["Sell", "Pro photo and video, a launch built for social, and a negotiator who doesn't blink.", "#value", "See what your home's worth →"],
          ].map(([t, d, h, cta]) => (
            <div key={t}>
              <h2 style={{ ...huge, marginBottom: 24, fontSize: "clamp(72px, 9vw, 140px)", lineHeight: 0.85, letterSpacing: "-.055em" }}>{t}<Dot /></h2>
              <p style={{ margin: "0 0 28px", fontSize: 20, lineHeight: 1.55, maxWidth: 460, opacity: 0.85 }}>{d}</p>
              <a href={h} style={{ color: "var(--accent)", fontSize: 18, fontWeight: 800 }}>{cta}</a>
            </div>
          ))}
        </div>
      </section>

      <section id="about" style={{ ...wrap, padding: "112px 32px", display: "grid", gridTemplateColumns: fit(340), gap: 48, alignItems: "center" }}>
        <Ph src={p.headshot} label="Headshot · square, bold lighting" alt={`${a.name} headshot`} className="dk" style={{ aspectRatio: "1 / 1" }} />
        <div>
          <h2 style={{ ...huge, marginBottom: 24, fontSize: 64, lineHeight: 0.95, letterSpacing: "-.045em" }}>Meet Alex</h2>
          <p style={{ margin: "0 0 16px", fontSize: 20, lineHeight: 1.6, color: "var(--muted)", whiteSpace: "pre-line" }}>{a.bio}</p>
          <p style={{ margin: "0 0 32px", fontSize: 20, lineHeight: 1.6, color: "var(--muted)" }}>
            Part of {c.teamName} at {broker}, led by {c.teamLeadName}. <a href={c.teamUrl} style={{ fontWeight: 700 }}>Meet the team →</a>
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 16, borderTop: "3px solid var(--ink)", paddingTop: 24 }}>
            {[[a.replyPromise.replace(/\s/g, ""), "Reply-time promise"], ["EN/ES", "Bilingual service"], [c.teamLeadSales, "Sales by team lead, last 5 yrs"]].map(([b, sm]) => (
              <div key={sm}>
                <p style={{ margin: 0, fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 900, letterSpacing: "-.04em" }}>{b}</p>
                <p style={{ margin: "4px 0 0", fontSize: 14, fontWeight: 600, color: "var(--muted)" }}>{sm}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OpenHouses s={s} h2={{ fontSize: 56, fontWeight: 900, letterSpacing: "-.03em" }} wrapWidth={1400} />

      {s.areas.length > 0 && (
        <section id="areas" style={{ ...wrap, paddingBottom: 112 }}>
          <div style={{ display: "grid", gridTemplateColumns: fit(300), gap: 24 }}>
            {s.areas.slice(0, 3).map((ar) => (
              <a key={ar.id} href="#contact" style={{ textDecoration: "none" }}>
                <Ph src={ar.photo} label="Area photo" alt={ar.name} style={{ position: "relative", minHeight: 360, alignItems: "flex-end", justifyContent: "flex-start" }}>
                  <b style={{ position: "relative", margin: 20, background: "var(--ground)", padding: "10px 16px", fontSize: 28, fontWeight: 900, letterSpacing: "-.03em", textTransform: "uppercase" }}>{ar.name}</b>
                </Ph>
              </a>
            ))}
          </div>
        </section>
        )}

      <section id="value" style={{ background: "var(--accent)", color: "#0E0E0E" }}>
        <div style={{ ...wrap, padding: "96px 32px" }}>
          <h2 style={{ ...huge, marginBottom: 32, fontSize: "clamp(48px, 7vw, 104px)" }}>What&apos;s it worth?</h2>
          <LeadForm kind="valuation" theme="statement" style={{ display: "flex", flexWrap: "wrap", gap: 12, maxWidth: 1100 }} statusStyle={{ fontWeight: 700 }}>
            <label htmlFor="s-v" className="sr">Home address</label>
            <input id="s-v" name="address" required type="text" placeholder="Your address" style={{ flex: "1 1 360px", border: "3px solid #0E0E0E", padding: "18px 20px", background: "#fff", color: "#0E0E0E" }} />
            <label htmlFor="s-vc" className="sr">Email or phone</label>
            <input id="s-vc" name="contact" required type="text" placeholder="Email or phone" style={{ flex: "1 1 260px", border: "3px solid #0E0E0E", padding: "18px 20px", background: "#fff", color: "#0E0E0E" }} />
            <button type="submit" style={{ background: "#0E0E0E", color: "#fff", border: 0, padding: "18px 32px", font: `800 17px ${font}`, cursor: "pointer" }}>Get my number →</button>
          </LeadForm>
          <p style={{ margin: "20px 0 0", fontSize: 16, fontWeight: 600 }}>Real comps, real person. Answer within 24 hours.</p>
        </div>
      </section>

      {review && (
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "112px 32px" }}>
          <p style={{ margin: "0 0 24px", fontSize: "clamp(30px, 3.6vw, 48px)", lineHeight: 1.2, fontWeight: 800, letterSpacing: "-.03em" }}>“{review.quote}”</p>
          <p style={{ margin: 0, fontSize: 17, fontWeight: 600, color: "var(--muted)" }}>{review.name} — {c.reviewLabel}</p>
        </section>
      )}

      <section id="contact" style={{ borderTop: "3px solid var(--ink)" }}>
        <div style={{ ...wrap, padding: "96px 32px", display: "grid", gridTemplateColumns: fit(400), gap: 56 }}>
          <div>
            <h2 style={{ ...huge, marginBottom: 28, fontSize: "clamp(64px, 9vw, 140px)", lineHeight: 0.85, letterSpacing: "-.055em" }}>Let&apos;s<br />talk<Dot /></h2>
            <p style={{ margin: "0 0 6px", fontSize: 24, fontWeight: 700 }}><a href={telHref(a.phone)} style={{ textDecoration: "none" }}>{a.phone}</a></p>
            <p style={{ margin: 0, fontSize: 24, fontWeight: 700, overflowWrap: "anywhere" }}><a href={mailHref(a.email)} style={{ textDecoration: "none" }}>{a.email}</a></p>
          </div>
          <LeadForm kind="contact" theme="statement" style={{ display: "flex", flexDirection: "column", gap: 18 }} statusStyle={{ fontWeight: 700 }}>
            <label style={label}>Name<input name="name" required type="text" autoComplete="name" style={field} /></label>
            <label style={label}>Phone or email<input name="contact" required type="text" style={field} /></label>
            <label style={label}>I want to
              <select name="intent" style={{ ...field, background: "var(--ground)" }}><option>Buy a home</option><option>Sell my home</option><option>Both</option></select>
            </label>
            <button type="submit" style={{ alignSelf: "flex-start", marginTop: 8, background: "var(--ink)", color: "var(--ground)", border: 0, padding: "20px 36px", font: `800 17px ${font}`, cursor: "pointer" }}>Send it →</button>
          </LeadForm>
        </div>
      </section>

      <footer style={{ background: "var(--ink)", color: "#BDBAB3" }}>
        <div style={{ ...wrap, padding: "40px 32px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 20, fontSize: 14, lineHeight: 1.7 }}>
          <div>
            <p style={{ margin: 0, color: "#fff", fontWeight: 900, fontSize: 18 }}>{a.name.toUpperCase()}<Dot /></p>
            <p style={{ margin: 0 }}>Real Estate Agent · DRE #{c.agentDre} · {c.teamName} · {c.brokerageName}{!isPlaceholder(c.brokerageDre) && <> · DRE #{c.brokerageDre}</>} · {c.officeAddress}</p>
          </div>
          <p style={{ margin: 0 }}>
            Equal Housing Opportunity · <a href={c.teamUrl} style={{ color: "#fff" }}>{c.teamName}</a> · <a href={a.interoProfileUrl} style={{ color: "#fff" }}>Alex&apos;s Intero profile</a> · <a href="/privacy" style={{ color: "#fff" }}>Privacy</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
