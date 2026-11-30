import type { CSSProperties } from "react";
import type { Settings } from "@/lib/types";
import { LeadForm } from "@/components/LeadForm";
import { OpenHouses } from "@/components/OpenHouses";
import { Ph, ThemeFonts, fit, mailHref, telHref } from "@/components/site-parts";
import { isPlaceholder } from "@/lib/defaults";
import { THEMES, colorVars } from "./meta";
import { StoryScroller } from "./story-fx";

/**
 * "Story": a cinematic, chaptered layout. An entrance screen, a one-line-per-screen story with a
 * gold-dust drawing that morphs as you scroll, four "how it works" panels, then the practical stuff
 * (listings, open houses, about, contact). "Text Alex" stays in the header the whole way down.
 */

const sans = "Manrope, system-ui, sans-serif";
const wrap: CSSProperties = { maxWidth: 1320, margin: "0 auto", padding: "0 32px", boxSizing: "border-box" };
const h2: CSSProperties = { margin: 0, fontWeight: 400, fontSize: "clamp(36px, 4.6vw, 60px)", lineHeight: 1.05, letterSpacing: "-.025em" };
const pillSolid: CSSProperties = { display: "inline-block", background: "var(--ink)", color: "var(--ground)", padding: "14px 26px", borderRadius: 999, fontWeight: 600, fontSize: 15, textDecoration: "none", border: 0, cursor: "pointer" };
const pillGhost: CSSProperties = { display: "inline-block", border: "1px solid rgba(255,255,255,.28)", color: "var(--ink)", padding: "13px 24px", borderRadius: 999, fontWeight: 500, fontSize: 15, textDecoration: "none" };
const field: CSSProperties = { padding: "14px 16px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.14)", borderRadius: 14, color: "var(--ink)", font: `400 16px ${sans}` };
const label: CSSProperties = { display: "flex", flexDirection: "column", gap: 8, fontSize: 13, color: "var(--muted)" };

const css = `
.t-story { --line: rgba(255,255,255,.12); }
.t-story section { scroll-margin-top: 72px; }
.t-story a { color: inherit; }
.st-header { position: fixed; inset: var(--preview-bar, 0px) 0 auto 0; z-index: 40; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); background: linear-gradient(rgba(14,12,10,.72), rgba(14,12,10,.35)); }
.st-nav a { text-decoration: none; opacity: .78; }
.st-nav a:hover { opacity: 1; }
@media (max-width: 760px) { .st-nav { display: none !important; } }

.st-enter { position: relative; min-height: 100svh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; overflow: hidden;
  background: radial-gradient(ellipse 55% 45% at 50% 42%, rgba(214,174,78,.20), rgba(214,174,78,0) 70%), radial-gradient(ellipse 90% 70% at 50% 100%, rgba(120,90,40,.18), rgba(0,0,0,0) 70%), var(--ground); }
.st-logo { width: min(520px, 76vw); height: auto; filter: drop-shadow(0 0 30px rgba(214,174,78,.35)) drop-shadow(0 0 90px rgba(214,174,78,.18)); animation: st-float 7s ease-in-out infinite; }
@keyframes st-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-10px) } }
.st-beam { position: absolute; left: 50%; top: 30%; width: 140px; height: 70%; transform: translateX(-50%); background: radial-gradient(ellipse at top, rgba(255,232,180,.22), rgba(255,232,180,0) 70%); filter: blur(18px); pointer-events: none; }
.st-scroll { display: inline-flex; gap: 6px; align-items: center; margin-top: 14px; font-size: 13px; color: var(--muted); text-decoration: none; }
.st-scroll span { display: inline-block; animation: st-bob 1.8s ease-in-out infinite; }
@keyframes st-bob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(4px) } }
@media (prefers-reduced-motion: reduce) { .st-logo, .st-scroll span { animation: none; } }

.st-story { position: relative; display: grid; grid-template-columns: 1fr 1fr; max-width: 1320px; margin: 0 auto; padding: 0 32px; }
.st-story-visual { position: sticky; top: 0; height: 100svh; grid-column: 2; grid-row: 1; padding: 96px 0 48px; }
.st-story-lines { grid-column: 1; grid-row: 1; }
.st-line { min-height: 100svh; display: flex; align-items: center; }
.st-line p { margin: 0; max-width: 560px; font-size: clamp(34px, 4.4vw, 58px); line-height: 1.08; letter-spacing: -.025em; opacity: .18; transform: translateY(14px); transition: opacity .6s ease, transform .6s ease; }
.st-line.is-on p { opacity: 1; transform: none; }
.st-dots { position: fixed; right: 22px; top: 50%; transform: translateY(-50%); list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; z-index: 30; opacity: 0; transition: opacity .4s; pointer-events: none; }
.st-dots.is-shown { opacity: 1; }
.st-dots li { width: 6px; height: 6px; border-radius: 50%; background: var(--muted); opacity: .35; transition: all .3s; }
.st-dots li.is-on { height: 22px; border-radius: 3px; background: var(--accent); opacity: 1; }
@media (max-width: 900px) {
  .st-story { grid-template-columns: 1fr; }
  .st-story-visual { grid-column: 1; height: 34svh; top: 72px; padding: 8px 0 0; z-index: 1; }
  .st-story-lines { grid-column: 1; grid-row: 2; position: relative; z-index: 2; }
  .st-line { min-height: 85svh; align-items: center; padding-top: 18svh; }
  .st-line p { font-size: clamp(30px, 8.5vw, 40px); }
  .st-dots { display: none; }
}

.st-panels { display: flex; gap: 14px; height: min(620px, 78svh); }
.st-panel { position: relative; flex: 1; min-width: 0; border-radius: 28px; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; padding: 28px; transition: flex .6s cubic-bezier(.2,.7,.2,1); background: linear-gradient(180deg, var(--panel), #0a0908); border: 1px solid var(--line); cursor: default; }
.st-panel:first-child, .st-panels:hover .st-panel:hover { flex: 2.6; }
.st-panels:hover .st-panel:first-child:not(:hover) { flex: 1; }
.st-panel .st-num { position: absolute; top: 24px; left: 28px; font-size: 13px; color: var(--accent); letter-spacing: .2em; }
.st-panel h3 { margin: 0; font-size: 26px; font-weight: 500; }
.st-panel p { margin: 10px 0 0; max-width: 360px; color: var(--muted); font-size: 16px; line-height: 1.55; opacity: 0; transform: translateY(8px); transition: opacity .4s .1s, transform .4s .1s; }
.st-panel:first-child p, .st-panels:hover .st-panel:hover p { opacity: 1; transform: none; }
.st-panels:hover .st-panel:first-child:not(:hover) p { opacity: 0; }
.st-glow { position: absolute; inset: 0; background: radial-gradient(circle at 50% 38%, rgba(214,174,78,.22), rgba(214,174,78,0) 55%); pointer-events: none; }
@media (max-width: 900px) {
  .st-panels { flex-direction: column; height: auto; }
  .st-panel { min-height: 200px; flex: none !important; }
  .st-panel p { opacity: 1 !important; transform: none !important; }
}
.st-card { border: 1px solid var(--line); border-radius: 24px; overflow: hidden; background: var(--panel); text-decoration: none; display: block; }
`;

export default function Story({ s }: { s: Settings }) {
  const { agent: a, compliance: c, photos: p, story } = s;
  const review = s.reviews[0];
  const listings = s.listings.slice(0, 3);
  const tel = telHref(a.phone);
  const textHref = tel.startsWith("tel:") ? `sms:${tel.slice(4)}` : "#contact";

  // Drawing sources for the story: 0 = a line-drawn house, 1 = the AB mark, 2 = Alex (traced from the headshot).
  const sources: { src: string; mode: "alpha" | "photo" }[] = [
    { src: "/brand/house-outline.svg", mode: "alpha" },
    { src: "/brand/ab-logo.png", mode: "alpha" },
    { src: p.headshot || "/brand/ab-logo.png", mode: p.headshot ? "photo" : "alpha" },
  ];
  const lines = story.lines.map((l) => l.text).filter(Boolean);
  const visualFor = lines.map((_, i) => (i === 0 ? 0 : i >= lines.length - 2 ? 2 : 1));

  return (
    <div className="t-story" style={{ ...colorVars(s, "story"), background: "var(--ground)", color: "var(--ink)", fontFamily: sans }}>
      <ThemeFonts href={THEMES.story.fontsHref} />
      <style>{css}</style>

      <header className="st-header">
        <div style={{ ...wrap, height: 68, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
          <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", fontWeight: 600, fontSize: 17 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/ab-logo.png" alt="" aria-hidden="true" width={56} height={28} style={{ height: 28, width: "auto" }} />
            {a.name}
          </a>
          <nav className="st-nav" style={{ display: "flex", gap: 28, fontSize: 15 }}>
            <a href="#why">Why</a>
            <a href="#how">How</a>
            <a href="#listings">Listings</a>
            <a href="#open-houses">Open houses</a>
            <a href="#who">Who</a>
          </nav>
          <a href={textHref} style={{ ...pillGhost, padding: "9px 18px", fontSize: 14 }}>Text Alex</a>
        </div>
      </header>

      {/* Entrance */}
      <section id="top" className="st-enter">
        <div className="st-beam" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="st-logo" src="/brand/ab-logo.png" alt={`${a.name} Homes`} width={520} height={261} />
        <h1 style={{ margin: "48px 24px 0", fontWeight: 400, fontSize: "clamp(28px, 3.6vw, 46px)", letterSpacing: "-.02em", lineHeight: 1.15 }}>{story.tagline}</h1>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 28 }}>
          <a href="#why" style={pillSolid}>Come in</a>
          <a href={textHref} style={pillGhost}>Text Alex</a>
        </div>
        <a href="#why" className="st-scroll">or scroll <span aria-hidden="true">⌄</span></a>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, ...wrap, padding: "0 32px 24px", display: "flex", justifyContent: "space-between", gap: 16, fontSize: 13, color: "var(--muted)" }}>
          <span>With {c.teamName} · {c.brokerageName.replace(" Services", "")}</span>
          <span>Se habla español</span>
        </div>
      </section>

      {/* Why: one line per screen */}
      <section id="why" aria-label="Alex's story">
        <StoryScroller lines={lines} sources={sources} visualFor={visualFor} />
      </section>

      {/* How: four panels */}
      <section id="how" style={{ ...wrap, padding: "120px 32px" }}>
        <h2 style={{ ...h2, marginBottom: 40 }}>Four steps, one person in your corner.</h2>
        <div className="st-panels">
          {story.steps.map((st, i) => (
            <div key={st.title} className="st-panel" style={i === 0 && p.hero ? { backgroundImage: `linear-gradient(180deg, rgba(14,12,10,.25), rgba(14,12,10,.92)), url("${p.hero}")`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
              {i !== 0 && <div className="st-glow" />}
              <span className="st-num">0{i + 1}</span>
              <h3>{st.title}</h3>
              <p>{st.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Listings */}
      <section id="listings" style={{ ...wrap, paddingBottom: 112 }}>
        <h2 style={{ ...h2, marginBottom: 40 }}>Homes Alex is showing</h2>
        <div style={{ display: "grid", gridTemplateColumns: fit(300), gap: 20 }}>
          {listings.map((l, i) => (
            <a key={l.id} href={l.url} className="st-card">
              <Ph src={l.photo} label={`Listing photo ${i + 1}`} alt={l.address} style={{ aspectRatio: "4 / 3" }} />
              <div style={{ padding: "18px 22px 22px" }}>
                <p style={{ margin: 0, fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--accent)" }}>{l.status}</p>
                <p style={{ margin: "8px 0 4px", fontSize: 22, fontWeight: 600 }}>{l.price}</p>
                <p style={{ margin: 0, color: "var(--muted)", fontSize: 15 }}>{l.beds} bd · {l.baths} ba · {l.sqft} sqft</p>
                <p style={{ margin: "6px 0 0", fontSize: 15 }}>{l.address}, {l.area}</p>
              </div>
            </a>
          ))}
        </div>
        <p style={{ margin: "18px 0 0", fontSize: 12, color: "var(--muted)" }}>{c.listingDisclaimer}</p>
      </section>

      <OpenHouses s={s} h2={h2} radius={20} wrapWidth={1320} />

      {/* Who */}
      <section id="who" style={{ ...wrap, padding: "40px 32px 120px", display: "grid", gridTemplateColumns: fit(360), gap: 64, alignItems: "center" }}>
        <div>
          <h2 style={{ ...h2, marginBottom: 28 }}>Built in Manteca.</h2>
          <p style={{ margin: "0 0 18px", fontSize: 18, lineHeight: 1.7, color: "var(--ink)", opacity: 0.9 }}>{a.bio}</p>
          <p style={{ margin: "0 0 36px", fontSize: 18, lineHeight: 1.7, color: "var(--muted)" }}>
            Alex is part of {c.teamName} at {c.brokerageName.replace(" Services", "")}, led by {c.teamLeadName}. You get a new agent&apos;s hustle and fast replies, with two decades of team experience behind every deal. Se habla español.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 40, marginBottom: 32 }}>
            <div><p style={{ margin: 0, fontSize: 40, color: "var(--accent)" }}>{c.teamYears}</p><p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--muted)" }}>Team experience</p></div>
            <div><p style={{ margin: 0, fontSize: 40, color: "var(--accent)" }}>{c.teamLeadSales}</p><p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--muted)" }}>Homes sold by the team lead, last 5 yrs</p></div>
          </div>
          <p style={{ margin: 0, fontSize: 12, color: "var(--muted)" }}>{c.statFootnote}</p>
          {review && !isPlaceholder(review.quote) && (
            <blockquote style={{ margin: "36px 0 0", paddingLeft: 20, borderLeft: "2px solid var(--accent)", fontSize: 18, lineHeight: 1.6 }}>
              “{review.quote}”<footer style={{ marginTop: 10, fontSize: 13, color: "var(--muted)" }}>{review.name} · {c.reviewLabel}</footer>
            </blockquote>
          )}
        </div>
        <Ph src={p.headshot} label="Headshot · 4:5" alt={`${a.name} headshot`} style={{ aspectRatio: "4 / 5", borderRadius: 28, maxWidth: 520, width: "100%", justifySelf: "center", boxShadow: "0 30px 80px rgba(0,0,0,.45), 0 0 0 1px rgba(214,174,78,.18)" }} />
      </section>

      {/* Contact */}
      <section id="contact" style={{ background: "var(--panel)", borderTop: "1px solid var(--line)" }}>
        <div style={{ ...wrap, padding: "112px 32px", display: "flex", flexWrap: "wrap", gap: 64 }}>
          <div style={{ flex: "1 1 340px" }}>
            <h2 style={{ ...h2, marginBottom: 20 }}>Let&apos;s talk.</h2>
            <p style={{ margin: "0 0 28px", fontSize: 17, lineHeight: 1.7, color: "var(--muted)" }}>Call, text, or send a note. Alex replies personally, usually in {a.replyPromise.replace("<", "under")}.</p>
            <p style={{ margin: "0 0 8px", fontSize: 22 }}><a href={tel} style={{ textDecoration: "none" }}>{a.phone}</a></p>
            <p style={{ margin: 0, fontSize: 18 }}><a href={mailHref(a.email)} style={{ textDecoration: "none", color: "var(--muted)" }}>{a.email}</a></p>
          </div>
          <LeadForm kind="contact" theme="story" style={{ flex: "1 1 460px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }} statusStyle={{ color: "var(--accent)" }}>
            <label style={label}>Name<input name="name" required type="text" autoComplete="name" style={field} /></label>
            <label style={label}>Phone<input name="phone" type="tel" autoComplete="tel" style={field} /></label>
            <label style={{ ...label, gridColumn: "1 / -1" }}>Email<input name="email" type="email" autoComplete="email" style={field} /></label>
            <label style={{ ...label, gridColumn: "1 / -1" }}>I&apos;m looking to
              <select name="intent" style={{ ...field, background: "var(--ground)" }}><option>Buy</option><option>Sell</option><option>Buy and sell</option><option>Just exploring</option></select>
            </label>
            <label style={{ ...label, gridColumn: "1 / -1" }}>Message<textarea name="message" rows={3} style={{ ...field, resize: "vertical" }} /></label>
            <button type="submit" style={{ ...pillSolid, gridColumn: "1 / -1", justifySelf: "start", padding: "15px 34px" }}>Send message</button>
          </LeadForm>
        </div>
      </section>

      <footer style={{ borderTop: "1px solid var(--line)" }}>
        <div style={{ ...wrap, padding: "40px 32px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 24, fontSize: 13, lineHeight: 1.8, color: "var(--muted)" }}>
          <div>
            <p style={{ margin: 0, color: "var(--ink)", fontWeight: 600 }}>{a.name}</p>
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
