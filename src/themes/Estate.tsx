import type { CSSProperties } from "react";
import type { Settings } from "@/lib/types";
import { LeadForm } from "@/components/LeadForm";
import { OpenHouses } from "@/components/OpenHouses";
import { Logo, Ph, ThemeFonts, fit, mailHref, telHref } from "@/components/site-parts";
import { isPlaceholder } from "@/lib/defaults";
import { THEMES, colorVars } from "./meta";

const serif = "'Bodoni Moda', serif";
const sans = "'Work Sans', sans-serif";
const cream = "#F3EFE7";
const wrap: CSSProperties = { maxWidth: 1240, margin: "0 auto", padding: "0 32px", boxSizing: "border-box" };
const eyebrow: CSSProperties = { margin: "0 0 12px", fontSize: 12, fontWeight: 600, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--brass)" };
const h2: CSSProperties = { margin: 0, fontFamily: serif, fontWeight: 400, fontSize: 48 };
const caps: CSSProperties = { fontSize: 13, fontWeight: 600, letterSpacing: ".18em", textTransform: "uppercase", textDecoration: "none" };
const btn: CSSProperties = { ...caps, background: "var(--accent)", color: cream, padding: "16px 28px", border: 0, cursor: "pointer", fontFamily: sans };
const label: CSSProperties = { display: "flex", flexDirection: "column", gap: 8, fontSize: 12, fontWeight: 600, letterSpacing: ".18em", textTransform: "uppercase" };
const field: CSSProperties = { padding: "14px 16px", border: "1px solid var(--line)", background: "#fff", color: "#1C2B45" };

export default function Estate({ s }: { s: Settings }) {
  const { agent: a, compliance: c, photos: p } = s;
  const [feat, ...rest] = s.listings;
  const review = s.reviews[0];
  const broker = c.brokerageName.replace(/ Services$/, "");

  return (
    <div className="t-estate" style={{ ...colorVars(s, "estate"), background: "var(--ground)", color: "var(--ink)", fontFamily: sans }}>
      <ThemeFonts href={THEMES.estate.fontsHref} />

      <div style={{ background: "var(--accent)", color: cream, fontSize: 13, letterSpacing: ".1em" }}>
        <div style={{ ...wrap, padding: "10px 32px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12 }}>
          <span>Tracy · Mountain House · Lathrop · Manteca</span>
          <span><a href={telHref(a.phone)} style={{ color: cream, textDecoration: "none" }}>{a.phone}</a> · DRE #{c.agentDre}</span>
        </div>
      </div>

      <header style={{ ...wrap, padding: "40px 32px 28px", textAlign: "center", borderBottom: "1px solid var(--line)" }}>
        <a href="#top" style={{ textDecoration: "none", color: "var(--accent)" }}>
          <Logo height={64} style={{ margin: "0 auto 14px" }} />
          <span style={{ display: "block", fontFamily: serif, fontSize: 44, letterSpacing: ".06em" }}>{a.name}</span>
          <span style={{ display: "block", marginTop: 6, fontSize: 12, letterSpacing: ".42em", textTransform: "uppercase", color: "var(--brass)" }}>Fine Homes · Tracy, California</span>
        </a>
        <nav style={{ marginTop: 28, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px 40px", fontSize: 13, fontWeight: 500, letterSpacing: ".2em", textTransform: "uppercase" }}>
          {[["#listings", "Properties"], ["#services", "Buy"], ["#services", "Sell"], ["#open-houses", "Open Houses"], ["#about", "About"], ["#contact", "Contact"]].map(([h, t]) => (
            <a key={t} href={h} style={{ textDecoration: "none" }}>{t}</a>
          ))}
        </nav>
      </header>

      <section id="top" style={{ ...wrap, paddingTop: 40, position: "relative" }}>
        <Ph src={p.hero} label="Hero photo · estate exterior · 2400×1350" alt="Featured estate exterior" style={{ height: "min(680px, 70vh)", minHeight: 360 }} />
        <div style={{ position: "relative", margin: "-180px 0 0 clamp(0px, 4vw, 48px)", maxWidth: 560, background: "var(--ground)", padding: "clamp(28px, 4vw, 48px)", boxShadow: "0 20px 60px rgba(28,43,69,.12)" }}>
          <p style={{ ...eyebrow, marginBottom: 16 }}>{c.teamName} · {broker}</p>
          <h1 style={{ margin: "0 0 20px", fontFamily: serif, fontWeight: 400, fontSize: "clamp(38px, 4.5vw, 58px)", lineHeight: 1.08 }}>An exceptional home deserves <i>exceptional</i> care.</h1>
          <p style={{ margin: "0 0 32px", fontSize: 17, lineHeight: 1.7, color: "var(--muted)" }}>Detail-driven, bilingual representation for buyers and sellers across Tracy and San Joaquin County, with two decades of team experience behind it.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <a href="#contact" style={btn}>Schedule a consultation</a>
            <a href="#value" style={{ ...caps, border: "1px solid var(--accent)", padding: "16px 28px" }}>Value my home</a>
          </div>
        </div>
      </section>

      <section id="listings" style={{ ...wrap, padding: "112px 32px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={eyebrow}>Signature properties</p>
          <h2 style={h2}>Currently offered</h2>
        </div>
        {feat && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 48, alignItems: "center", marginBottom: 64 }}>
            <Ph src={feat.photo} label="Featured listing · main photo" alt={feat.address} style={{ flex: "1.4 1 520px", aspectRatio: "3 / 2" }} />
            <div style={{ flex: "1 1 340px" }}>
              <p style={{ ...eyebrow, marginBottom: 10, letterSpacing: ".26em" }}>{feat.area}{feat.status !== "For sale" ? ` · ${feat.status}` : ""}</p>
              <h3 style={{ margin: "0 0 16px", fontFamily: serif, fontWeight: 400, fontSize: 38, lineHeight: 1.15 }}>{feat.address}</h3>
              <p style={{ margin: "0 0 24px", fontSize: 24 }}>{feat.price}</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 16, borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", padding: "20px 0", marginBottom: 28, textAlign: "center" }}>
                {[[feat.beds, "Beds"], [feat.baths, "Baths"], [feat.sqft, "Sq ft"]].map(([v, k]) => (
                  <div key={k}><p style={{ margin: 0, fontFamily: serif, fontSize: 26 }}>{v}</p><p style={{ margin: "2px 0 0", fontSize: 12, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--muted)" }}>{k}</p></div>
                ))}
              </div>
              <a href={feat.url || c.teamUrl} style={{ ...caps, letterSpacing: ".2em" }}>View property details →</a>
            </div>
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: fit(260), gap: 28 }}>
          {rest.slice(0, 3).map((l, i) => (
            <a key={l.id} href={l.url || c.teamUrl} style={{ textDecoration: "none" }}>
              <Ph src={l.photo} label={`Listing ${i + 2}`} alt={l.address} style={{ aspectRatio: "4 / 3" }} />
              <p style={{ margin: "16px 0 4px", fontFamily: serif, fontSize: 22 }}>{l.address}</p>
              <p style={{ margin: 0, color: "var(--muted)", fontSize: 15 }}>{l.area} · {l.status === "Sold" ? "Sold" : l.price}</p>
            </a>
          ))}
        </div>
        <p style={{ margin: "32px 0 0", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>{c.listingDisclaimer} <a href={c.teamUrl}>View all team listings →</a></p>
      </section>

      <section id="services" style={{ background: "var(--accent)", color: cream }}>
        <div style={{ ...wrap, padding: "112px 32px" }}>
          <h2 style={{ ...h2, textAlign: "center", marginBottom: 56 }}>How Alex can help</h2>
          <div style={{ display: "grid", gridTemplateColumns: fit(280), gap: 48 }}>
            {[
              ["i.", "Buyers", "Curated tours, early word on new listings through the team, and seasoned negotiation."],
              ["ii.", "Sellers", "Editorial photography, staging guidance and a launch plan tailored to your property."],
              ["iii.", "Relocation", "Moving from the Bay Area? A clear guide to commutes, schools and communities."],
            ].map(([n, t, d]) => (
              <div key={t} style={{ textAlign: "center", padding: "0 12px" }}>
                <p style={{ margin: "0 0 16px", fontFamily: serif, fontStyle: "italic", fontSize: 30, color: "var(--brass)" }}>{n}</p>
                <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 600, letterSpacing: ".26em", textTransform: "uppercase" }}>{t}</h3>
                <p style={{ margin: 0, lineHeight: 1.75, opacity: 0.82 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OpenHouses s={s} h2={h2} wrapWidth={1240} padTop={112} />

      {s.areas.length > 0 && (
        <section id="areas" style={{ ...wrap, padding: "112px 32px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}><p style={eyebrow}>Communities</p><h2 style={h2}>Where Alex works</h2></div>
          <div style={{ display: "grid", gridTemplateColumns: fit(480), gap: 40 }}>
            {s.areas.slice(0, 4).map((ar) => (
              <a key={ar.id} href="#contact" style={{ display: "flex", flexWrap: "wrap", gap: 24, textDecoration: "none", alignItems: "center" }}>
                <Ph src={ar.photo} label="Area" alt={ar.name} style={{ flex: "0 0 200px", height: 200 }} />
                <div style={{ flex: "1 1 200px" }}>
                  <h3 style={{ margin: "0 0 8px", fontFamily: serif, fontWeight: 400, fontSize: 28 }}>{ar.name}</h3>
                  <p style={{ margin: 0, color: "var(--muted)", lineHeight: 1.6 }}>{ar.blurb}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
        )}

      <section id="about" style={{ background: "var(--panel)" }}>
        <div style={{ ...wrap, padding: "112px 32px", display: "flex", flexWrap: "wrap", gap: 72, alignItems: "center" }}>
          <div style={{ flex: "1 1 520px" }}>
            {review && (
              <>
                <p style={{ margin: "0 0 32px", fontFamily: serif, fontStyle: "italic", fontSize: 34, lineHeight: 1.4 }}>“{review.quote}”</p>
                <p style={{ ...eyebrow, margin: "0 0 48px", fontSize: 13, letterSpacing: ".22em" }}>{review.name} · {c.reviewLabel}</p>
              </>
            )}
            <h2 style={{ ...h2, fontSize: 36, marginBottom: 16 }}>About Alex</h2>
            <p style={{ margin: "0 0 16px", fontSize: 17, lineHeight: 1.8, color: "var(--muted)", whiteSpace: "pre-line" }}>{a.bio}</p>
            <p style={{ margin: "0 0 28px", fontSize: 17, lineHeight: 1.8, color: "var(--muted)" }}>
              Alex is a member of {c.teamName} at {broker}. The team is led by {c.teamLeadName}, who has closed {c.teamLeadSales} sales over the last five years. Se habla español.
            </p>
            <a href={c.teamUrl} style={{ ...caps, letterSpacing: ".2em" }}>Meet {c.teamName} →</a>
          </div>
          <div style={{ flex: "1 1 340px", maxWidth: 420, border: "1px solid var(--brass)", padding: 16 }}>
            <Ph src={p.headshot} label="Headshot · 4:5" alt={`${a.name} headshot`} style={{ aspectRatio: "4 / 5" }} />
          </div>
        </div>
      </section>

      <section id="value" style={{ ...wrap, paddingTop: 112 }}>
        <div style={{ border: "1px solid var(--line)", padding: "clamp(28px, 5vw, 56px)", display: "flex", flexWrap: "wrap", gap: 32, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 360px" }}>
            <h2 style={{ ...h2, fontSize: 36, marginBottom: 10 }}>A private valuation of your home</h2>
            <p style={{ margin: 0, color: "var(--muted)" }}>Confidential, no obligation, prepared personally by Alex.</p>
          </div>
          <LeadForm kind="valuation" theme="estate" style={{ flex: "1 1 420px", display: "flex", flexWrap: "wrap", gap: 10 }} statusStyle={{ color: "var(--brass)" }}>
            <label htmlFor="e-v" className="sr">Property address</label>
            <input id="e-v" name="address" required type="text" placeholder="Property address" style={{ ...field, flex: "1 1 240px", padding: "16px 18px" }} />
            <label htmlFor="e-vc" className="sr">Email or phone</label>
            <input id="e-vc" name="contact" required type="text" placeholder="Email or phone" style={{ ...field, flex: "1 1 200px", padding: "16px 18px" }} />
            <button type="submit" style={btn}>Request</button>
          </LeadForm>
        </div>
      </section>

      <section id="contact" style={{ maxWidth: 820, margin: "0 auto", padding: "112px 32px", textAlign: "center" }}>
        <h2 style={{ ...h2, marginBottom: 16 }}>Begin the conversation</h2>
        <p style={{ margin: "0 0 48px", color: "var(--muted)", fontSize: 17 }}>
          <a href={telHref(a.phone)} style={{ color: "inherit", textDecoration: "none" }}>{a.phone}</a> · <a href={mailHref(a.email)} style={{ color: "inherit", textDecoration: "none" }}>{a.email}</a>
        </p>
        <LeadForm kind="contact" theme="estate" style={{ display: "grid", gridTemplateColumns: fit(240), gap: 16, textAlign: "left" }} statusStyle={{ textAlign: "center", color: "var(--brass)" }}>
          <label style={label}>First name<input name="firstName" required type="text" autoComplete="given-name" style={field} /></label>
          <label style={label}>Last name<input name="lastName" type="text" autoComplete="family-name" style={field} /></label>
          <label style={label}>Email<input name="email" type="email" autoComplete="email" style={field} /></label>
          <label style={label}>Phone<input name="phone" type="tel" autoComplete="tel" style={field} /></label>
          <label style={{ ...label, gridColumn: "1 / -1" }}>Message<textarea name="message" rows={4} style={{ ...field, resize: "vertical" }} /></label>
          <button type="submit" style={{ ...btn, gridColumn: "1 / -1", justifySelf: "center", padding: "18px 44px", letterSpacing: ".2em" }}>Send inquiry</button>
        </LeadForm>
      </section>

      <footer style={{ background: "var(--accent)", color: "#CFD5DE" }}>
        <div style={{ ...wrap, padding: "48px 32px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 24, fontSize: 13, lineHeight: 1.8 }}>
          <div>
            <p style={{ margin: 0, fontFamily: serif, fontSize: 24, color: cream }}>{a.name}</p>
            <p style={{ margin: 0 }}>Real Estate Agent · DRE #{c.agentDre}</p>
            <p style={{ margin: 0 }}>{c.teamName} · {c.brokerageName}{!isPlaceholder(c.brokerageDre) && <> · DRE #{c.brokerageDre}</>}</p>
            <p style={{ margin: 0 }}>{c.officeAddress}</p>
          </div>
          <div style={{ maxWidth: 420 }}>
            <p style={{ margin: 0 }}>Equal Housing Opportunity. All information deemed reliable but not guaranteed.</p>
            <p style={{ margin: 0 }}>
              <a href={c.teamUrl} style={{ color: cream }}>{c.teamName}</a> · <a href={a.interoProfileUrl} style={{ color: cream }}>Alex&apos;s Intero profile</a> · <a href="/privacy" style={{ color: cream }}>Privacy</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
