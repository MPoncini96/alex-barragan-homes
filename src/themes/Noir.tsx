import type { CSSProperties } from "react";
import type { Settings } from "@/lib/types";
import { LeadForm } from "@/components/LeadForm";
import { OpenHouses } from "@/components/OpenHouses";
import { Logo, Ph, ThemeFonts, fit, mailHref, telHref } from "@/components/site-parts";
import { isPlaceholder } from "@/lib/defaults";
import { THEMES, colorVars } from "./meta";

const serif = "'Cormorant Garamond', serif";
const wrap: CSSProperties = { maxWidth: 1280, margin: "0 auto", padding: "0 32px", boxSizing: "border-box" };
const eyebrow: CSSProperties = { margin: "0 0 16px", fontSize: 13, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--accent)" };
const h2: CSSProperties = { margin: 0, fontFamily: serif, fontWeight: 400, fontSize: 52, lineHeight: 1.1 };
const caps: CSSProperties = { fontSize: 13, letterSpacing: ".2em", textTransform: "uppercase" };
const btnSolid: CSSProperties = { background: "var(--accent)", color: "#111", padding: "18px 32px", ...caps, letterSpacing: ".18em", textDecoration: "none", fontWeight: 500, border: 0, cursor: "pointer", font: "500 13px Jost, sans-serif" };
const line = "1px solid rgba(255,255,255,.3)";
const field: CSSProperties = { padding: "14px 0", background: "transparent", border: 0, borderBottom: line, color: "var(--ink)" };
const label: CSSProperties = { display: "flex", flexDirection: "column", gap: 8, fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--muted)" };

export default function Noir({ s }: { s: Settings }) {
  const { agent: a, compliance: c, photos: p } = s;
  const listings = s.listings.slice(0, 3);
  const areas = s.areas.slice(0, 4);
  const review = s.reviews[0];

  return (
    <div className="t-noir" style={{ ...colorVars(s, "noir"), background: "var(--ground)", color: "var(--ink)", fontFamily: "Jost, sans-serif", fontWeight: 300 }}>
      <ThemeFonts href={THEMES.noir.fontsHref} />

      <header style={{ ...wrap, padding: "28px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 16, textDecoration: "none", color: "var(--ink)", fontFamily: serif, fontSize: 26, letterSpacing: ".28em", fontWeight: 500 }}><Logo height={44} />{a.name.toUpperCase()}</a>
        <nav style={{ display: "flex", flexWrap: "wrap", gap: 32, fontSize: 13, letterSpacing: ".18em", textTransform: "uppercase" }}>
          {[["#listings", "Listings"], ["#buy", "Buy"], ["#sell", "Sell"], ["#open-houses", "Open Houses"], ["#about", "About"]].map(([h, t]) => (
            <a key={h} href={h} style={{ color: "var(--ink)", textDecoration: "none" }}>{t}</a>
          ))}
        </nav>
        <a href="#contact" style={{ border: "1px solid var(--accent)", color: "var(--accent)", padding: "13px 24px", ...caps, letterSpacing: ".18em", textDecoration: "none" }}>Let&apos;s talk</a>
      </header>

      <section id="top" style={{ position: "relative", minHeight: 760, display: "flex", alignItems: "flex-end" }}>
        <Ph src={p.hero} label="Hero photo · twilight exterior · 2400×1350" alt="Featured home exterior" style={{ position: "absolute", inset: 0 }} />
        {/* Scrim: darkest behind the text (left/bottom) so the copy stays readable on bright daytime photos. */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(8,8,8,.78) 0%, rgba(8,8,8,.55) 45%, rgba(8,8,8,.12) 85%), linear-gradient(0deg, rgba(8,8,8,.55) 0%, rgba(8,8,8,0) 55%), rgba(8,8,8,.18)" }} />
        <div style={{ ...wrap, position: "relative", width: "100%", paddingBottom: 96 }}>
          <p style={{ ...eyebrow, marginBottom: 20, textShadow: "0 1px 10px rgba(0,0,0,.7)" }}>Tracy · Mountain House · The Central Valley</p>
          <h1 style={{ margin: 0, fontFamily: serif, fontWeight: 400, fontSize: "clamp(48px, 7vw, 96px)", lineHeight: 1.02, maxWidth: 900, color: "#fff", textShadow: "0 2px 24px rgba(0,0,0,.45)" }}>Homes worth coming home to.</h1>
          <p style={{ margin: "28px 0 40px", maxWidth: 560, fontSize: 18, lineHeight: 1.7, color: "#fff", textShadow: "0 1px 12px rgba(0,0,0,.6)" }}>
            Personal, bilingual representation for buyers and sellers across Tracy — backed by {c.teamName} at {c.brokerageName.replace(" Services", "")}. Se habla español.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            <a href="#value" style={btnSolid}>What&apos;s my home worth?</a>
            <a href={c.teamUrl} style={{ border: "1px solid rgba(255,255,255,.7)", color: "#fff", padding: "18px 32px", ...caps, letterSpacing: ".18em", textDecoration: "none" }}>Search all homes</a>
          </div>
        </div>
      </section>

      <section style={{ borderBottom: "1px solid rgba(255,255,255,.1)" }}>
        <div style={{ ...wrap, padding: "56px 32px", display: "grid", gridTemplateColumns: fit(220), gap: 32, textAlign: "center" }}>
          <p style={{ gridColumn: "1 / -1", margin: 0, fontSize: 12, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--muted)" }}>The team behind Alex · {c.teamName}, {c.brokerageName.replace(" Services", "")}</p>
          <Stat big={c.teamYears} small="Team experience in the Valley" />
          <Stat big={c.teamLeadSales} small="Homes sold by the team lead, last 5 yrs" />
          <Stat big="English · Español" small="Fully bilingual service" size={40} />
        </div>
      </section>

      <section id="about" style={{ ...wrap, padding: "120px 32px", display: "flex", flexWrap: "wrap", gap: 72, alignItems: "center" }}>
        <Ph src={p.headshot} label="Headshot · 4:5" alt={`${a.name} headshot`} style={{ flex: "1 1 380px", aspectRatio: "4 / 5", maxWidth: 520 }} />
        <div style={{ flex: "1 1 420px" }}>
          <p style={eyebrow}>Meet Alex</p>
          <h2 style={{ ...h2, marginBottom: 28 }}>Local roots. A higher standard of service.</h2>
          <p style={{ margin: "0 0 20px", fontSize: 17, lineHeight: 1.8, color: "var(--muted)", whiteSpace: "pre-line" }}>{a.bio}</p>
          <p style={{ margin: "0 0 36px", fontSize: 17, lineHeight: 1.8, color: "var(--muted)" }}>
            Alex is part of {c.teamName} at {c.brokerageName.replace(" Services", "")}, led by {c.teamLeadName}. You get a new agent&apos;s hustle and fast replies, with two decades of team experience behind every deal. Se habla español.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 32 }}>
            <a href="#contact" style={{ ...caps, color: "var(--accent)" }}>Work with Alex →</a>
            <a href={c.teamUrl} style={{ ...caps, color: "var(--muted)" }}>Meet {c.teamName} →</a>
          </div>
        </div>
      </section>

      <section id="listings" style={{ ...wrap, paddingBottom: 120 }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 48 }}>
          <h2 style={h2}>Featured properties</h2>
          <a href={c.teamUrl} style={caps}>All {c.teamName} listings →</a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: fit(300), gap: 32 }}>
          {listings.map((l, i) => (
            <a key={l.id} href={l.url || c.teamUrl} style={{ textDecoration: "none", color: "var(--ink)" }}>
              <Ph src={l.photo} label={`Listing photo ${i + 1}`} alt={l.address} style={{ aspectRatio: "4 / 3" }} />
              <p style={{ margin: "22px 0 6px", fontSize: 12, letterSpacing: ".22em", textTransform: "uppercase", color: l.status === "Sold" ? "var(--muted)" : "var(--accent)" }}>{l.status}</p>
              <h3 style={{ margin: "0 0 8px", fontFamily: serif, fontWeight: 500, fontSize: 28 }}>{l.address}</h3>
              <p style={{ margin: 0, color: "var(--muted)", fontSize: 15 }}>{l.area} · {l.beds} bd · {l.baths} ba · {l.sqft} sq ft</p>
              <p style={{ margin: "10px 0 0", fontSize: 20 }}>{l.price}</p>
            </a>
          ))}
        </div>
        <p style={{ margin: "32px 0 0", fontSize: 13, color: "var(--muted)" }}>{c.listingDisclaimer}</p>
      </section>

      <section style={{ background: "var(--panel)" }}>
        <div style={{ ...wrap, padding: "120px 32px", display: "grid", gridTemplateColumns: fit(340), gap: 48 }}>
          <Service id="buy" eyebrowText="Buying" title="Find the right home, not just a home." href="#contact" cta="Start your search →"
            body={`From first showing to final signature: neighborhood insight, early word on new listings through ${c.teamName}, and steady negotiation.`} />
          <Service id="sell" eyebrowText="Selling" title="Positioned, presented, and priced to win." href="#value" cta="Get your home's value →"
            body="Professional photography, staging guidance and a marketing plan built for your home." />
        </div>
      </section>

      <section id="value" style={{ maxWidth: 1000, margin: "0 auto", padding: "120px 32px", textAlign: "center" }}>
        <h2 style={{ ...h2, fontSize: 56, marginBottom: 16 }}>What is your home worth?</h2>
        <p style={{ margin: "0 0 40px", fontSize: 17, color: "var(--muted)" }}>A personal valuation from Alex — not an algorithm. Delivered within 24 hours.</p>
        <LeadForm kind="valuation" theme="noir" style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }} statusStyle={{ color: "var(--accent)" }}>
          <label htmlFor="n-addr" className="sr">Property address</label>
          <input id="n-addr" name="address" required type="text" placeholder="Property address" style={{ flex: "1 1 420px", padding: "18px 20px", background: "transparent", border: line, color: "var(--ink)" }} />
          <label htmlFor="n-contact" className="sr">Email or phone</label>
          <input id="n-contact" name="contact" required type="text" placeholder="Email or phone" style={{ flex: "1 1 260px", padding: "18px 20px", background: "transparent", border: line, color: "var(--ink)" }} />
          <button type="submit" style={{ ...btnSolid, padding: "18px 36px" }}>Get my valuation</button>
        </LeadForm>
      </section>

      <OpenHouses s={s} h2={h2} wrapWidth={1280} />

      {s.areas.length > 0 && (
        <section id="areas" style={{ ...wrap, paddingBottom: 120 }}>
          <h2 style={{ ...h2, marginBottom: 48 }}>Neighborhoods</h2>
          <div style={{ display: "grid", gridTemplateColumns: fit(260), gap: 20 }}>
            {areas.map((ar) => (
              <a key={ar.id} href="#contact" style={{ textDecoration: "none" }}>
                <Ph src={ar.photo} label="Area photo" alt={ar.name} style={{ position: "relative", aspectRatio: "3 / 4", alignItems: "flex-end", justifyContent: "flex-start" }}>
                  <b style={{ position: "relative", padding: 24, font: `400 30px ${serif}`, color: "#fff", textShadow: "0 2px 12px rgba(0,0,0,.5)" }}>{ar.name}</b>
                </Ph>
              </a>
            ))}
          </div>
        </section>
        )}

      {review && (
        <section style={{ background: "var(--panel)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto", padding: "120px 32px", textAlign: "center" }}>
            <p style={{ margin: 0, fontFamily: serif, fontSize: 96, lineHeight: 0.6, color: "var(--accent)" }} aria-hidden="true">“</p>
            <p style={{ margin: "0 0 28px", fontFamily: serif, fontSize: 34, lineHeight: 1.4 }}>{review.quote}</p>
            <p style={{ margin: 0, ...caps, letterSpacing: ".22em", color: "var(--muted)" }}>{review.name} · {c.reviewLabel}</p>
          </div>
        </section>
      )}

      <section id="contact" style={{ ...wrap, padding: "120px 32px", display: "flex", flexWrap: "wrap", gap: 72 }}>
        <div style={{ flex: "1 1 360px" }}>
          <h2 style={{ ...h2, fontSize: 56, lineHeight: 1.05, marginBottom: 24 }}>Let&apos;s start the conversation.</h2>
          <p style={{ margin: "0 0 32px", fontSize: 17, lineHeight: 1.8, color: "var(--muted)" }}>Call, text, or send a note — Alex replies personally.</p>
          <p style={{ margin: "0 0 8px", fontSize: 20 }}><a href={telHref(a.phone)} style={{ color: "var(--ink)", textDecoration: "none" }}>{a.phone}</a></p>
          <p style={{ margin: 0, fontSize: 20 }}><a href={mailHref(a.email)} style={{ color: "var(--ink)", textDecoration: "none" }}>{a.email}</a></p>
        </div>
        <LeadForm kind="contact" theme="noir" style={{ flex: "1 1 480px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 20 }} statusStyle={{ color: "var(--accent)" }}>
          <label style={label}>Name<input name="name" required type="text" autoComplete="name" style={field} /></label>
          <label style={label}>Phone<input name="phone" type="tel" autoComplete="tel" style={field} /></label>
          <label style={{ ...label, gridColumn: "1 / -1" }}>Email<input name="email" type="email" autoComplete="email" style={field} /></label>
          <label style={{ ...label, gridColumn: "1 / -1" }}>I&apos;m looking to
            <select name="intent" style={{ ...field, background: "var(--ground)" }}><option>Buy</option><option>Sell</option><option>Buy and sell</option><option>Just exploring</option></select>
          </label>
          <label style={{ ...label, gridColumn: "1 / -1" }}>Message<textarea name="message" rows={3} style={{ ...field, resize: "vertical" }} /></label>
          <button type="submit" style={{ ...btnSolid, gridColumn: "1 / -1", justifySelf: "start", padding: "18px 40px" }}>Send message</button>
        </LeadForm>
      </section>

      <footer style={{ borderTop: "1px solid rgba(255,255,255,.1)" }}>
        <div style={{ ...wrap, padding: "48px 32px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 24, fontSize: 13, lineHeight: 1.8, color: "var(--muted)" }}>
          <div>
            <p style={{ margin: 0, fontFamily: serif, fontSize: 22, letterSpacing: ".24em", color: "var(--ink)" }}>{a.name.toUpperCase()}</p>
            <p style={{ margin: 0 }}>Real Estate Agent · DRE #{c.agentDre}</p>
            <p style={{ margin: 0 }}>{c.teamName} · {c.brokerageName}{!isPlaceholder(c.brokerageDre) && <> · DRE #{c.brokerageDre}</>}</p>
            <p style={{ margin: 0 }}>{c.officeAddress}</p>
          </div>
          <div style={{ maxWidth: 420 }}>
            <p style={{ margin: 0 }}>Equal Housing Opportunity. Information deemed reliable but not guaranteed.</p>
            <p style={{ margin: 0 }}><a href={c.teamUrl}>{c.teamName}</a> · <a href={a.interoProfileUrl}>Alex&apos;s Intero profile</a> · <a href="/privacy">Privacy policy</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Stat({ big, small, size = 52 }: { big: string; small: string; size?: number }) {
  return (
    <div>
      <p style={{ margin: 0, fontFamily: serif, fontSize: size, lineHeight: size < 52 ? 1.3 : 1.1, color: "var(--accent)" }}>{big}</p>
      <p style={{ margin: "6px 0 0", fontSize: 12, letterSpacing: ".22em", textTransform: "uppercase", color: "var(--muted)" }}>{small}</p>
    </div>
  );
}

function Service({ id, eyebrowText, title, body, href, cta }: { id: string; eyebrowText: string; title: string; body: string; href: string; cta: string }) {
  return (
    <div id={id} style={{ borderTop: "1px solid var(--accent)", paddingTop: 36 }}>
      <p style={{ ...eyebrow, marginBottom: 14 }}>{eyebrowText}</p>
      <h3 style={{ margin: "0 0 20px", fontFamily: serif, fontWeight: 400, fontSize: 40 }}>{title}</h3>
      <p style={{ margin: "0 0 28px", fontSize: 17, lineHeight: 1.8, color: "var(--muted)" }}>{body}</p>
      <a href={href} style={caps}>{cta}</a>
    </div>
  );
}
