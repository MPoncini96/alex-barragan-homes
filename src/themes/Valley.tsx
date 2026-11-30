import type { CSSProperties } from "react";
import type { Settings } from "@/lib/types";
import { LeadForm } from "@/components/LeadForm";
import { OpenHouses } from "@/components/OpenHouses";
import { Logo, Ph, ThemeFonts, fit, mailHref, telHref } from "@/components/site-parts";
import { isPlaceholder } from "@/lib/defaults";
import { THEMES, colorVars } from "./meta";

const serif = "Fraunces, serif";
const sans = "'DM Sans', sans-serif";
const wrap: CSSProperties = { maxWidth: 1320, margin: "0 auto", padding: "0 32px", boxSizing: "border-box" };
const eyebrow: CSSProperties = { margin: "0 0 14px", fontSize: 14, fontWeight: 600, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--clay)" };
const h2: CSSProperties = { margin: 0, fontFamily: serif, fontWeight: 300, fontSize: 48, lineHeight: 1.1 };
const pill: CSSProperties = { background: "var(--accent)", color: "#fff", borderRadius: 999, fontSize: 15, fontWeight: 600, textDecoration: "none", border: 0, cursor: "pointer", fontFamily: sans };
const label: CSSProperties = { display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600 };
const field: CSSProperties = { padding: "14px 18px", border: 0, borderRadius: 14, background: "#fff", color: "#2B2A26" };

export default function Valley({ s }: { s: Settings }) {
  const { agent: a, compliance: c, photos: p } = s;
  const broker = c.brokerageName.replace(/ Services$/, "");

  return (
    <div className="t-valley" style={{ ...colorVars(s, "valley"), background: "var(--ground)", color: "var(--ink)", fontFamily: sans }}>
      <ThemeFonts href={THEMES.valley.fontsHref} />

      <header style={{ ...wrap, padding: "24px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", color: "var(--ink)", fontFamily: serif, fontSize: 26, fontWeight: 400 }}><Logo height={40} /><span>{a.name} <i style={{ color: "var(--accent)" }}>Homes</i></span></a>
        <nav style={{ display: "flex", flexWrap: "wrap", gap: 28, fontSize: 15, fontWeight: 500 }}>
          <a href={c.teamUrl} style={{ textDecoration: "none" }}>Search homes</a>
          <a href="#move" style={{ textDecoration: "none" }}>Moving to Tracy</a>
          <a href="#value" style={{ textDecoration: "none" }}>Sell</a>
          <a href="#open-houses" style={{ textDecoration: "none" }}>Open Houses</a>
          <a href="#reviews" style={{ textDecoration: "none" }}>Reviews</a>
        </nav>
        <a href="#contact" style={{ ...pill, padding: "12px 22px" }}>Say hello</a>
      </header>

      <section id="top" style={{ ...wrap, paddingTop: 8 }}>
        <div style={{ position: "relative", borderRadius: 28, overflow: "hidden", minHeight: 680, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Ph src={p.hero} label="Hero photo · golden-hour backyard · 2400×1400" alt="Backyard at golden hour" style={{ position: "absolute", inset: 0 }} />
          {/* Scrim: darker behind the centered copy so it stays readable on bright daytime photos. */}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(22,20,16,.62) 0%, rgba(22,20,16,.45) 60%, rgba(22,20,16,.3) 100%)" }} />
          <div style={{ position: "relative", textAlign: "center", padding: "48px 24px", maxWidth: 860 }}>
            <h1 style={{ margin: "0 0 20px", fontFamily: serif, fontWeight: 300, fontSize: "clamp(46px, 6.5vw, 88px)", lineHeight: 1.02, color: "#fff", textShadow: "0 2px 24px rgba(0,0,0,.45)" }}>More space. More sky.<br /><i>More home.</i></h1>
            <p style={{ margin: "0 0 36px", fontSize: 19, lineHeight: 1.6, color: "#fff", textShadow: "0 1px 12px rgba(0,0,0,.6)" }}>Helping families find their place in Tracy and the Valley — and helping homeowners sell for what they&apos;re worth.</p>
            <div style={{ display: "inline-flex", flexWrap: "wrap", justifyContent: "center", gap: 6, background: "#fff", padding: 8, borderRadius: 999 }}>
              <a href={c.teamUrl} style={{ ...pill, padding: "14px 26px" }}>I&apos;m buying</a>
              <a href="#value" style={{ color: "var(--ink)", padding: "14px 26px", borderRadius: 999, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>I&apos;m selling</a>
              <a href="#move" style={{ color: "var(--ink)", padding: "14px 26px", borderRadius: 999, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>I&apos;m relocating</a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" style={{ ...wrap, padding: "96px 32px", display: "flex", flexWrap: "wrap", gap: 64, alignItems: "center" }}>
        <Ph src={p.headshot} label="Headshot · arch crop" alt={`${a.name} headshot`} style={{ flex: "1 1 360px", maxWidth: 480, aspectRatio: "4 / 5", borderRadius: "240px 240px 24px 24px" }} />
        <div style={{ flex: "1 1 460px" }}>
          <p style={eyebrow}>Hi, I&apos;m {a.name.split(" ")[0]}</p>
          <h2 style={{ ...h2, fontSize: 54, lineHeight: 1.08, marginBottom: 24 }}>Your neighbor in the real estate business.</h2>
          <p style={{ margin: "0 0 32px", fontSize: 18, lineHeight: 1.75, color: "var(--muted)", whiteSpace: "pre-line" }}>{a.bio}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 40 }}>
            {[["EN · ES", "Hablamos español"], [c.teamYears, `${c.teamName} experience`], [c.teamLeadSales, "Sales by team lead, last 5 yrs"]].map(([b, sm]) => (
              <div key={sm}><p style={{ margin: 0, fontFamily: serif, fontSize: 44, color: "var(--accent)" }}>{b}</p><p style={{ margin: "2px 0 0", fontSize: 15, color: "var(--muted)" }}>{sm}</p></div>
            ))}
          </div>
          <p style={{ margin: "24px 0 0", fontSize: 14, color: "var(--muted)" }}>
            Alex is part of {c.teamName} at {broker}. <a href={c.teamUrl} style={{ fontWeight: 600 }}>Meet the team →</a>
          </p>
        </div>
      </section>

      <section style={{ background: "var(--panel)" }}>
        <div style={{ ...wrap, padding: "96px 32px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 40 }}>
            <h2 style={h2}>Homes Alex loves right now</h2>
            <a href={c.teamUrl} style={{ fontWeight: 600 }}>Search every listing →</a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: fit(290), gap: 24 }}>
            {s.listings.slice(0, 3).map((l, i) => (
              <a key={l.id} href={l.url || c.teamUrl} style={{ background: "#fff", borderRadius: 20, overflow: "hidden", textDecoration: "none" }}>
                <Ph src={l.photo} label={`Listing photo ${i + 1}`} alt={l.address} style={{ aspectRatio: "4 / 3" }} />
                <div style={{ padding: "22px 24px 26px" }}>
                  <p style={{ ...eyebrow, margin: "0 0 6px", fontSize: 13, letterSpacing: ".1em" }}>{l.area}{l.status !== "For sale" ? ` · ${l.status}` : ""}</p>
                  <h3 style={{ margin: "0 0 6px", fontFamily: serif, fontWeight: 400, fontSize: 26, color: "#2B2A26" }}>{l.price}</h3>
                  <p style={{ margin: 0, color: "var(--muted)" }}>{l.address} · {l.beds} bd · {l.baths} ba · {l.sqft} sq ft</p>
                </div>
              </a>
            ))}
          </div>
          <p style={{ margin: "24px 0 0", fontSize: 14, color: "var(--muted)" }}>{c.listingDisclaimer}</p>
        </div>
      </section>

      <section id="move" style={{ ...wrap, padding: "96px 32px", display: "flex", flexWrap: "wrap", gap: 56, alignItems: "center" }}>
        <div style={{ flex: "1 1 440px" }}>
          <p style={eyebrow}>Coming from the Bay Area?</p>
          <h2 style={{ ...h2, marginBottom: 24 }}>Everything you&apos;d want to know before moving to Tracy.</h2>
          <ul style={{ margin: "0 0 32px", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 14, fontSize: 17 }}>
            {["Commute options — ACE train, I-580 and I-205", "Schools and parks by neighborhood", "What your Bay Area budget buys here"].map((t) => (
              <li key={t} style={{ display: "flex", gap: 12, alignItems: "baseline" }}><span style={{ color: "var(--accent)" }} aria-hidden="true">●</span>{t}</li>
            ))}
          </ul>
          <a href="#contact" style={{ display: "inline-block", border: "1.5px solid var(--accent)", padding: "14px 26px", borderRadius: 999, fontWeight: 600, textDecoration: "none" }}>Get the free relocation guide</a>
        </div>
        <Ph src={p.lifestyle} label="Lifestyle photo · park or downtown" alt="Life in Tracy" style={{ flex: "1 1 460px", aspectRatio: "5 / 4", borderRadius: 24 }} />
      </section>

      <OpenHouses s={s} h2={h2} radius={20} wrapWidth={1320} />

      {s.areas.length > 0 && (
        <section id="areas" style={{ ...wrap, paddingBottom: 96 }}>
          <h2 style={{ ...h2, fontSize: 44, marginBottom: 28 }}>Neighborhood guides</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {s.areas.map((ar) => (
              <a key={ar.id} href="#contact" style={{ background: "var(--panel)", padding: "16px 26px", borderRadius: 999, fontSize: 17, fontWeight: 500, textDecoration: "none" }}>{ar.name}</a>
            ))}
          </div>
        </section>
        )}

      <section id="value" style={{ background: "var(--accent)", color: "#fff" }}>
        <div style={{ ...wrap, padding: "96px 32px", display: "flex", flexWrap: "wrap", gap: 56, alignItems: "center" }}>
          <div style={{ flex: "1 1 420px" }}>
            <h2 style={{ ...h2, fontSize: 52, lineHeight: 1.05, marginBottom: 16 }}>Thinking of selling?</h2>
            <p style={{ margin: "0 0 32px", fontSize: 18, lineHeight: 1.7, opacity: 0.88 }}>Get a free, honest estimate of your home&apos;s value — prepared by Alex, not a robot.</p>
            <LeadForm kind="valuation" theme="valley" style={{ display: "flex", flexWrap: "wrap", gap: 8, background: "#fff", padding: 8, borderRadius: 28, maxWidth: 620 }} statusStyle={{ color: "#2B2A26", padding: "4px 12px 8px" }}>
              <label htmlFor="v-v" className="sr">Home address</label>
              <input id="v-v" name="address" required type="text" placeholder="Your home address" style={{ flex: "1 1 220px", border: 0, padding: "12px 18px", background: "transparent", color: "#2B2A26" }} />
              <label htmlFor="v-vc" className="sr">Email or phone</label>
              <input id="v-vc" name="contact" required type="text" placeholder="Email or phone" style={{ flex: "1 1 180px", border: 0, padding: "12px 18px", background: "transparent", color: "#2B2A26" }} />
              <button type="submit" style={{ ...pill, background: "var(--clay)", padding: "14px 26px" }}>Get my estimate</button>
            </LeadForm>
          </div>
          <Ph src={p.sold} label="Recently sold home photo" alt="Recently sold home" style={{ flex: "1 1 380px", aspectRatio: "4 / 3", borderRadius: 24 }} />
        </div>
      </section>

      <section id="reviews" style={{ ...wrap, padding: "96px 32px" }}>
        <h2 style={{ ...h2, textAlign: "center", marginBottom: 40 }}>What clients say</h2>
        <div style={{ display: "grid", gridTemplateColumns: fit(300), gap: 24 }}>
          {s.reviews.slice(0, 3).map((r) => (
            <figure key={r.id} style={{ margin: 0, background: "var(--panel)", borderRadius: 20, padding: 32 }}>
              <p style={{ margin: "0 0 16px", color: "var(--clay)", letterSpacing: ".2em" }} aria-label="5 stars">★★★★★</p>
              <blockquote style={{ margin: "0 0 20px", fontFamily: serif, fontSize: 21, lineHeight: 1.5 }}>{r.quote}</blockquote>
              <figcaption style={{ color: "var(--muted)" }}>{r.name} · {c.reviewLabel}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="contact" style={{ ...wrap, paddingBottom: 96 }}>
        <div style={{ background: "var(--panel)", borderRadius: 28, padding: "clamp(28px, 5vw, 64px)", display: "flex", flexWrap: "wrap", gap: 56 }}>
          <div style={{ flex: "1 1 320px" }}>
            <h2 style={{ ...h2, fontSize: 52, lineHeight: 1.05, marginBottom: 16 }}>Let&apos;s find your <i>next</i> home.</h2>
            <p style={{ margin: "0 0 28px", fontSize: 18, color: "var(--muted)" }}>Text or call anytime — Alex usually answers within the hour.</p>
            <p style={{ margin: "0 0 6px", fontSize: 20, fontWeight: 600 }}><a href={telHref(a.phone)} style={{ textDecoration: "none" }}>{a.phone}</a></p>
            <p style={{ margin: 0, fontSize: 20, fontWeight: 600, overflowWrap: "anywhere" }}><a href={mailHref(a.email)} style={{ textDecoration: "none" }}>{a.email}</a></p>
          </div>
          <LeadForm kind="contact" theme="valley" style={{ flex: "1 1 460px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 14 }}>
            <label style={label}>Name<input name="name" required type="text" autoComplete="name" style={field} /></label>
            <label style={label}>Phone<input name="phone" type="tel" autoComplete="tel" style={field} /></label>
            <label style={{ ...label, gridColumn: "1 / -1" }}>Email<input name="email" type="email" autoComplete="email" style={field} /></label>
            <label style={{ ...label, gridColumn: "1 / -1" }}>Tell Alex a little about what you&apos;re looking for<textarea name="message" rows={4} style={{ ...field, resize: "vertical" }} /></label>
            <button type="submit" style={{ ...pill, gridColumn: "1 / -1", justifySelf: "start", padding: "16px 34px", fontSize: 16 }}>Send message</button>
          </LeadForm>
        </div>
      </section>

      <footer style={{ borderTop: "1px solid var(--line)" }}>
        <div style={{ ...wrap, padding: "40px 32px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 20, fontSize: 14, lineHeight: 1.7, color: "var(--muted)" }}>
          <div>
            <p style={{ margin: 0, fontFamily: serif, fontSize: 22, color: "var(--ink)" }}>{a.name} <i>Homes</i></p>
            <p style={{ margin: 0 }}>Real Estate Agent · DRE #{c.agentDre} · {c.teamName} · {c.brokerageName}{!isPlaceholder(c.brokerageDre) && <> · DRE #{c.brokerageDre}</>} · {c.officeAddress}</p>
          </div>
          <p style={{ margin: 0 }}>Equal Housing Opportunity · <a href={c.teamUrl}>{c.teamName}</a> · <a href={a.interoProfileUrl}>Alex&apos;s Intero profile</a> · <a href="/privacy">Privacy</a></p>
        </div>
      </footer>
    </div>
  );
}
