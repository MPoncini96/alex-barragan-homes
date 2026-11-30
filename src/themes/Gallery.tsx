import type { CSSProperties } from "react";
import type { Settings } from "@/lib/types";
import { LeadForm } from "@/components/LeadForm";
import { OpenHouses } from "@/components/OpenHouses";
import { Logo, Ph, ThemeFonts, fit, mailHref, telHref } from "@/components/site-parts";
import { isPlaceholder } from "@/lib/defaults";
import { THEMES, colorVars } from "./meta";

const font = "'Hanken Grotesk', sans-serif";
const wrap: CSSProperties = { maxWidth: 1360, margin: "0 auto", padding: "0 32px", boxSizing: "border-box" };
const h2: CSSProperties = { margin: 0, fontSize: 44, fontWeight: 600, letterSpacing: "-.03em" };
const pill: CSSProperties = { background: "var(--accent)", color: "#fff", border: 0, borderRadius: 999, font: `600 15px ${font}`, cursor: "pointer", textDecoration: "none" };
const label: CSSProperties = { display: "flex", flexDirection: "column", gap: 8, fontSize: 14, fontWeight: 600 };
const field: CSSProperties = { padding: "14px 16px", border: "1px solid var(--line)", borderRadius: 4, background: "#fff", color: "#111" };

export default function Gallery({ s }: { s: Settings }) {
  const { agent: a, compliance: c, photos: p } = s;
  const [l1, ...rest] = s.listings;
  const review = s.reviews[0];
  const broker = c.brokerageName.replace(/ Services$/, "");

  return (
    <div className="t-gallery" style={{ ...colorVars(s, "gallery"), background: "var(--ground)", color: "var(--ink)", fontFamily: font }}>
      <ThemeFonts href={THEMES.gallery.fontsHref} />

      <header style={{ borderBottom: "1px solid var(--line)" }}>
        <div style={{ ...wrap, padding: "22px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
          <a href="#top" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", color: "var(--ink)", fontSize: 22, fontWeight: 700, letterSpacing: "-.02em" }}>
            <Logo height={36} />
            <span>{a.name}<span style={{ fontWeight: 400, color: "var(--muted)" }}> Homes</span></span>
          </a>
          <nav style={{ display: "flex", flexWrap: "wrap", gap: 28, fontSize: 15, fontWeight: 500 }}>
            <a href={c.teamUrl} style={{ textDecoration: "none" }}>Search</a>
            <a href="#buy" style={{ textDecoration: "none" }}>Buy</a>
            <a href="#sell" style={{ textDecoration: "none" }}>Sell</a>
            <a href="#open-houses" style={{ textDecoration: "none" }}>Open Houses</a>
            <a href="#about" style={{ textDecoration: "none" }}>About</a>
          </nav>
          <a href="#contact" style={{ ...pill, padding: "12px 22px" }}>Contact Alex</a>
        </div>
      </header>

      <section id="top" style={{ ...wrap, paddingTop: 56, display: "flex", flexWrap: "wrap", gap: 48, alignItems: "stretch" }}>
        <div style={{ flex: "1 1 440px", display: "flex", flexDirection: "column", justifyContent: "center", padding: "40px 0" }}>
          <p style={{ margin: "0 0 24px", fontSize: 14, fontWeight: 600, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--muted)" }}>Real estate in Tracy, CA</p>
          <h1 style={{ margin: 0, fontSize: "clamp(48px, 6vw, 84px)", lineHeight: 1, fontWeight: 600, letterSpacing: "-.035em" }}>Find your place in the Valley.</h1>
          <p style={{ margin: "28px 0 36px", maxWidth: 480, fontSize: 19, lineHeight: 1.6, color: "var(--muted)" }}>
            Buying, selling or just curious what&apos;s out there? Start with a local, bilingual agent backed by {c.teamName} at {broker.replace(" Real Estate", "")}.
          </p>
          <form action={c.teamUrl} target="_blank" style={{ display: "flex", flexWrap: "wrap", gap: 8, border: "1px solid var(--line)", borderRadius: 999, padding: 8, maxWidth: 560 }}>
            <label htmlFor="g-q" className="sr">City, neighborhood or address</label>
            <input id="g-q" name="q" type="text" placeholder="City, neighborhood or address" style={{ flex: "1 1 240px", border: 0, padding: "12px 18px", background: "transparent", color: "var(--ink)", outlineOffset: 4 }} />
            <button type="submit" style={{ ...pill, padding: "14px 28px" }}>Search homes</button>
          </form>
          <p style={{ margin: "18px 0 0", fontSize: 14, color: "var(--muted)" }}>Selling? <a href="#value" style={{ fontWeight: 600 }}>Get a free home valuation →</a></p>
        </div>
        <Ph src={p.hero} label="Hero photo · bright interior · 1800×1600" alt="Bright home interior" style={{ flex: "1.3 1 520px", minHeight: 640, borderRadius: 4 }} />
      </section>

      <section style={{ ...wrap, padding: "48px 32px", display: "grid", gridTemplateColumns: fit(200), gap: 24, borderBottom: "1px solid var(--line)" }}>
        <Stat big={a.replyPromise} small="Alex's reply-time promise" />
        <Stat big="EN · ES" small="Fully bilingual service" />
        <Stat big={c.teamYears} small={`${c.teamName} experience`} />
        <Stat big={c.teamLeadSales} small={`Homes sold by team lead ${c.teamLeadName}, last 5 yrs`} />
      </section>

      <section style={{ ...wrap, padding: "112px 32px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 40 }}>
          <h2 style={h2}>Featured listings</h2>
          <a href={c.teamUrl} style={{ fontWeight: 600 }}>See all homes for sale →</a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: fit(380), gap: 28 }}>
          {l1 && (
            <a href={l1.url || c.teamUrl} style={{ gridRow: "span 2", display: "flex", flexDirection: "column", textDecoration: "none" }}>
              <Ph src={l1.photo} label="Listing photo 1 · large" alt={l1.address} style={{ flex: "1 1 auto", minHeight: 520, borderRadius: 4 }} />
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8, marginTop: 18 }}>
                <h3 style={{ margin: 0, fontSize: 22, fontWeight: 600 }}>{l1.price}</h3>
                <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", border: "1px solid var(--ink)", padding: "4px 10px" }}>{l1.status}</span>
              </div>
              <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>{l1.address}, {l1.area} · {l1.beds} bd · {l1.baths} ba · {l1.sqft} sq ft</p>
            </a>
          )}
          {rest.slice(0, 2).map((l, i) => (
            <a key={l.id} href={l.url || c.teamUrl} style={{ textDecoration: "none" }}>
              <Ph src={l.photo} label={`Listing photo ${i + 2}`} alt={l.address} style={{ aspectRatio: "16 / 10", borderRadius: 4 }} />
              <h3 style={{ margin: "18px 0 0", fontSize: 22, fontWeight: 600 }}>{l.price}{l.status === "Sold" ? " · Sold" : ""}</h3>
              <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>{l.address}, {l.area} · {l.beds} bd · {l.baths} ba</p>
            </a>
          ))}
        </div>
        <p style={{ margin: "28px 0 0", fontSize: 14, color: "var(--muted)" }}>{c.listingDisclaimer}</p>
      </section>

      <section style={{ background: "var(--panel)" }}>
        <div style={{ ...wrap, padding: "112px 32px", display: "grid", gridTemplateColumns: fit(360), gap: 64 }}>
          <Steps id="buy" title="Buying with Alex" steps={[
            ["Plan", "Budget, pre-approval and a short list of neighborhoods that fit."],
            ["Tour", `New listings the day they hit, plus early word through ${c.teamName}'s network.`],
            ["Win", "A strong offer strategy and steady hands through closing."],
          ]} />
          <Steps id="sell" title="Selling with Alex" steps={[
            ["Price", "A valuation built from real local comps, walked through in person."],
            ["Prepare", "Staging advice, pro photos and video that make buyers stop scrolling."],
            ["Sell", "Targeted marketing, open houses and tough negotiation on your side."],
          ]} />
        </div>
      </section>

      <section id="value" style={{ ...wrap, padding: "112px 32px" }}>
        <div style={{ background: "var(--accent)", color: "#fff", borderRadius: 4, padding: "clamp(32px, 6vw, 64px)", display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 360px" }}>
            <h2 style={{ ...h2, fontSize: 40, marginBottom: 12 }}>What&apos;s your home worth today?</h2>
            <p style={{ margin: 0, fontSize: 18, opacity: 0.8 }}>Free, personal estimate from Alex within 24 hours.</p>
          </div>
          <LeadForm kind="valuation" theme="gallery" style={{ flex: "1 1 440px", display: "flex", flexWrap: "wrap", gap: 10 }}>
            <label htmlFor="g-v" className="sr">Home address</label>
            <input id="g-v" name="address" required type="text" placeholder="Your home address" style={{ flex: "1 1 260px", border: 0, borderRadius: 999, padding: "16px 22px", color: "#111" }} />
            <label htmlFor="g-vc" className="sr">Email or phone</label>
            <input id="g-vc" name="contact" required type="text" placeholder="Email or phone" style={{ flex: "1 1 200px", border: 0, borderRadius: 999, padding: "16px 22px", color: "#111" }} />
            <button type="submit" style={{ ...pill, background: "#fff", color: "#111", padding: "16px 28px" }}>Get estimate</button>
          </LeadForm>
        </div>
      </section>

      <OpenHouses s={s} h2={h2} radius={16} wrapWidth={1360} />

      {s.areas.length > 0 && (
        <section id="areas" style={{ ...wrap, paddingBottom: 112 }}>
          <h2 style={{ ...h2, marginBottom: 32 }}>Explore the area</h2>
          <div style={{ display: "grid", gridTemplateColumns: fit(300), columnGap: 24, borderTop: "1px solid var(--line)" }}>
            {s.areas.slice(0, 6).map((ar) => (
              <a key={ar.id} href="#contact" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 4px", borderBottom: "1px solid var(--line)", textDecoration: "none", fontSize: 24, fontWeight: 500 }}>
                {ar.name} <span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </section>
        )}

      <section id="about" style={{ ...wrap, paddingBottom: 112, display: "flex", flexWrap: "wrap", gap: 64, alignItems: "center" }}>
        <Ph src={p.headshot} label="Headshot · square" alt={`${a.name} headshot`} style={{ flex: "1 1 320px", maxWidth: 440, aspectRatio: "1 / 1", borderRadius: "50%" }} />
        <div style={{ flex: "1 1 480px" }}>
          {review && (
            <>
              <p style={{ margin: "0 0 24px", fontSize: 32, lineHeight: 1.35, fontWeight: 500, letterSpacing: "-.02em" }}>“{review.quote}”</p>
              <p style={{ margin: "0 0 40px", color: "var(--muted)" }}>— {review.name}, {c.reviewLabel}</p>
            </>
          )}
          <h2 style={{ margin: "0 0 12px", fontSize: 28, fontWeight: 600 }}>About Alex</h2>
          <p style={{ margin: "0 0 16px", fontSize: 18, lineHeight: 1.7, color: "var(--muted)", whiteSpace: "pre-line" }}>{a.bio}</p>
          <p style={{ margin: "0 0 20px", fontSize: 18, lineHeight: 1.7, color: "var(--muted)" }}>
            Alex is part of {c.teamName} at {broker}, led by {c.teamLeadName}, so every client gets his full attention plus two decades of team experience. Se habla español.
          </p>
          <a href={c.teamUrl} style={{ fontWeight: 600 }}>Meet {c.teamName} →</a>
        </div>
      </section>

      <section id="contact" style={{ background: "var(--panel)" }}>
        <div style={{ ...wrap, padding: "112px 32px", display: "flex", flexWrap: "wrap", gap: 64 }}>
          <div style={{ flex: "1 1 360px" }}>
            <h2 style={{ ...h2, fontSize: 52, lineHeight: 1.02, letterSpacing: "-.035em", marginBottom: 20 }}>Talk to Alex.</h2>
            <p style={{ margin: "0 0 28px", fontSize: 18, color: "var(--muted)" }}>Most messages get a reply within the hour.</p>
            <p style={{ margin: "0 0 6px", fontSize: 20, fontWeight: 600 }}><a href={telHref(a.phone)} style={{ textDecoration: "none" }}>{a.phone}</a></p>
            <p style={{ margin: 0, fontSize: 20, fontWeight: 600 }}><a href={mailHref(a.email)} style={{ textDecoration: "none" }}>{a.email}</a></p>
          </div>
          <LeadForm kind="contact" theme="gallery" style={{ flex: "1 1 520px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
            <label style={label}>Name<input name="name" required type="text" autoComplete="name" style={field} /></label>
            <label style={label}>Phone<input name="phone" type="tel" autoComplete="tel" style={field} /></label>
            <label style={{ ...label, gridColumn: "1 / -1" }}>Email<input name="email" type="email" autoComplete="email" style={field} /></label>
            <label style={{ ...label, gridColumn: "1 / -1" }}>How can Alex help?<textarea name="message" rows={4} style={{ ...field, resize: "vertical" }} /></label>
            <button type="submit" style={{ ...pill, gridColumn: "1 / -1", justifySelf: "start", padding: "16px 36px", fontSize: 16 }}>Send</button>
          </LeadForm>
        </div>
      </section>

      <footer style={{ ...wrap, padding: "40px 32px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 20, fontSize: 14, lineHeight: 1.7, color: "var(--muted)" }}>
        <div>
          <p style={{ margin: 0, color: "var(--ink)", fontWeight: 700 }}>{a.name} Homes</p>
          <p style={{ margin: 0 }}>Real Estate Agent · DRE #{c.agentDre} · {c.teamName} · {c.brokerageName}{!isPlaceholder(c.brokerageDre) && <> · DRE #{c.brokerageDre}</>}</p>
          <p style={{ margin: 0 }}>{c.officeAddress}</p>
        </div>
        <p style={{ margin: 0 }}>Equal Housing Opportunity · <a href={c.teamUrl}>{c.teamName}</a> · <a href={a.interoProfileUrl}>Alex&apos;s Intero profile</a> · <a href="/privacy">Privacy</a></p>
      </footer>
    </div>
  );
}

function Stat({ big, small }: { big: string; small: string }) {
  return (
    <div>
      <p style={{ margin: 0, fontSize: 40, fontWeight: 600, letterSpacing: "-.02em" }}>{big}</p>
      <p style={{ margin: "4px 0 0", color: "var(--muted)" }}>{small}</p>
    </div>
  );
}

function Steps({ id, title, steps }: { id: string; title: string; steps: [string, string][] }) {
  return (
    <div id={id}>
      <h2 style={{ ...h2, fontSize: 40, marginBottom: 32 }}>{title}</h2>
      <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 24 }}>
        {steps.map(([t, d], i) => (
          <li key={t} style={{ display: "flex", gap: 20, borderTop: "1px solid var(--line)", paddingTop: 24 }}>
            <b style={{ fontSize: 15, minWidth: 32 }}>0{i + 1}</b>
            <div>
              <p style={{ margin: "0 0 6px", fontSize: 19, fontWeight: 600 }}>{t}</p>
              <p style={{ margin: 0, color: "var(--muted)", lineHeight: 1.6 }}>{d}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
