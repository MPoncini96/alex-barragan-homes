import type { Metadata } from "next";
import { getPublishedSettings } from "@/lib/settings";
import { THEME_IDS } from "@/lib/types";
import { THEMES } from "@/themes/meta";

export const metadata: Metadata = { title: "Pick a design", robots: { index: false, follow: false } };

/** Deep link straight to the "Website content" entry in the CMS, where the Design choice lives. */
const ADMIN_ENTRY = "/admin/#/collections/site/entries/content";

/** /designs: every design side by side (live, scaled-down previews) so Alex can compare and pick. */
export default async function DesignsPage() {
  const s = await getPublishedSettings();
  return (
    <main style={{ minHeight: "100vh", background: "#f4f2ee", color: "#151515", font: "400 16px/1.5 system-ui, -apple-system, Segoe UI, sans-serif", padding: "48px 24px 80px" }}>
      <style>{`
        .dz-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(380px, 100%), 1fr)); gap: 28px; max-width: 1320px; margin: 0 auto; }
        .dz-card { background: #fff; border-radius: 18px; overflow: hidden; box-shadow: 0 1px 2px rgba(0,0,0,.06), 0 8px 30px rgba(0,0,0,.06); display: flex; flex-direction: column; }
        .dz-card.is-live { outline: 3px solid #C9A96E; }
        .dz-frame { position: relative; aspect-ratio: 16 / 11; overflow: hidden; background: #ddd; }
        .dz-frame iframe { position: absolute; top: 0; left: 0; width: 1440px; height: 990px; border: 0; transform-origin: 0 0; pointer-events: none; }
        .dz-btn { display: inline-block; padding: 10px 16px; border-radius: 999px; font-size: 14px; font-weight: 600; text-decoration: none; }
      `}</style>
      <div style={{ maxWidth: 1320, margin: "0 auto 36px" }}>
        <h1 style={{ margin: "0 0 8px", fontSize: 36, letterSpacing: "-.02em" }}>Pick a design</h1>
        <p style={{ margin: 0, maxWidth: 720, color: "#555" }}>
          All six use the same content (bio, photos, listings), only the look changes. Open any one full screen to try it.
          To switch, click <b>Use this design</b>, choose it under <b>Design</b>, and press <b>Save</b>. The live site updates in about 2 minutes.
        </p>
      </div>
      <div className="dz-grid">
        {THEME_IDS.map((id) => {
          const live = s.theme === id;
          return (
            <article key={id} className={`dz-card${live ? " is-live" : ""}`}>
              <a href={`/preview/${id}/`} className="dz-frame" aria-label={`Open the ${THEMES[id].name} preview`}>
                <iframe src={`/preview/${id}/?thumb=1`} title={`${THEMES[id].name} preview`} loading="lazy" tabIndex={-1} data-thumb />
              </a>
              <div style={{ padding: "18px 20px 20px", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 22 }}>
                    {THEMES[id].name} {live && <span style={{ marginLeft: 8, fontSize: 12, fontWeight: 700, color: "#8a6a2a", background: "#f5ecd9", padding: "3px 8px", borderRadius: 999, verticalAlign: "middle" }}>LIVE NOW</span>}
                  </h2>
                  <p style={{ margin: "6px 0 0", color: "#666", fontSize: 15 }}>{THEMES[id].tagline}</p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: "auto" }}>
                  <a className="dz-btn" href={`/preview/${id}/`} style={{ border: "1px solid #ccc", color: "#151515" }}>Preview full screen</a>
                  {!live && <a className="dz-btn" href={ADMIN_ENTRY} style={{ background: "#151515", color: "#fff" }}>Use this design</a>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {/* Scale each 1440px-wide preview to fit its card. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){function fit(){document.querySelectorAll('iframe[data-thumb]').forEach(function(f){var w=f.parentElement.clientWidth;f.style.transform='scale('+(w/1440)+')';});}fit();addEventListener('resize',fit);})();`,
        }}
      />
    </main>
  );
}
