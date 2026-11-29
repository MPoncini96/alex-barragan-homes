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
    <main>
      <div style={{ position: "sticky", top: 0, zIndex: 50, background: "#111", color: "#fff", font: "500 13px system-ui, sans-serif", padding: "10px 16px", display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
        <span>Preview: <b>{THEMES[theme].name}</b>{s.theme === theme ? " (live design)" : ""}</span>
        {THEME_IDS.map((t) => (
          <a key={t} href={`/preview/${t}`} style={{ color: t === theme ? "#C9A96E" : "#bbb" }}>{THEMES[t].name}</a>
        ))}
        <span style={{ color: "#888" }}>Static preview (editing disabled on this host)</span>
      </div>
      <SiteRenderer s={s} theme={theme} />
    </main>
  );
}
