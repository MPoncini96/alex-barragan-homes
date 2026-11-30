import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedSettings } from "@/lib/settings";
import { THEME_IDS, isThemeId } from "@/lib/types";
import { THEMES } from "@/themes/meta";
import { SiteRenderer } from "@/themes";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export function generateStaticParams() {
  return THEME_IDS.map((theme) => ({ theme }));
}

/** /preview/gallery etc. — shows the saved content in any design, without changing the live site. */
export default async function PreviewPage({ params }: PageProps<"/preview/[theme]">) {
  const { theme } = await params;
  if (!isThemeId(theme)) notFound();
  const s = await getPublishedSettings();
  return (
    <main style={{ ["--preview-bar" as string]: "38px" }}>
      <div style={{ position: "sticky", top: 0, zIndex: 50, background: "#111", color: "#fff", font: "500 13px system-ui, sans-serif", padding: "10px 16px", display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
        <span>Preview: <b>{THEMES[theme].name}</b>{s.theme === theme ? " (live design)" : ""}</span>
        {THEME_IDS.map((t) => (
          <a key={t} href={`/preview/${t}`} style={{ color: t === theme ? "#C9A96E" : "#bbb" }}>{THEMES[t].name}</a>
        ))}
        <a href="/designs/" style={{ color: "#bbb" }}>All designs</a>
        {s.theme !== theme && <a href="/admin/#/collections/site/entries/content" style={{ color: "#111", background: "#C9A96E", padding: "2px 10px", borderRadius: 999 }}>Use this design</a>}
      </div>
      {/* Thumbnails on /designs load ?thumb=1: hide this bar there. */}
      <script dangerouslySetInnerHTML={{ __html: "if(location.search.indexOf('thumb')>-1){document.currentScript.previousElementSibling.style.display='none';document.currentScript.parentElement.style.setProperty('--preview-bar','0px')}" }} />
      <SiteRenderer s={s} theme={theme} />
    </main>
  );
}
