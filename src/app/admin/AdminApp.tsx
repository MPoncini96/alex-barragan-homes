"use client";

import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import type { Area, Listing, Review, Role, Settings, ThemeId, VersionInfo } from "@/lib/types";
import { THEME_IDS } from "@/lib/types";
import { DEFAULT_SETTINGS } from "@/lib/defaults";
import { THEMES, resolveColors } from "@/themes/meta";
import { SiteRenderer } from "@/themes";
import { listVersionsAction, logoutAction, restoreVersionAction, saveSettingsAction } from "./actions";

type Tab = "design" | "colors" | "photos" | "about" | "listings" | "areas" | "reviews" | "compliance" | "history" | "preview";

const uid = () => Math.random().toString(36).slice(2, 9);

export default function AdminApp({ initial, role, storageWarning }: { initial: Settings; role: Role; storageWarning: boolean }) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [tab, setTab] = useState<Tab>("design");
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [saving, startSave] = useTransition();
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);
  const isAdmin = role === "admin";

  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const update = (fn: (d: Settings) => Settings) => setDraft((d) => fn(structuredClone(d)));

  function save() {
    startSave(async () => {
      const res = await saveSettingsAction(draft);
      if (res.ok) {
        setSaved(res.data);
        setDraft(res.data);
        setMsg({ kind: "ok", text: "Published! The live site is updated." });
      } else setMsg({ kind: "err", text: res.error });
    });
  }

  const tabs: [Tab, string][] = [
    ["design", "Design"],
    ["colors", "Colors"],
    ["photos", "Photos"],
    ["about", "About & contact"],
    ["listings", "Listings"],
    ["areas", "Neighborhoods"],
    ["reviews", "Reviews"],
    ["compliance", "Licensing & stats"],
    ...(isAdmin ? ([["history", "History"]] as [Tab, string][]) : []),
    ["preview", "Preview"],
  ];

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900 font-sans">
      <header className="sticky top-0 z-40 bg-white border-b border-neutral-200">
        <div className="flex flex-wrap items-center gap-3 px-4 py-3">
          <div className="mr-auto">
            <p className="font-semibold leading-tight">Alex Barragan Homes · Portal</p>
            <p className="text-xs text-neutral-500">
              Signed in as {isAdmin ? "admin" : "Alex"} · {saved.updatedAt ? `last published ${new Date(saved.updatedAt).toLocaleString()} by ${saved.updatedBy}` : "not published yet"}
            </p>
          </div>
          <a href="/" target="_blank" className="text-sm underline text-neutral-600">View live site ↗</a>
          {dirty && (
            <button onClick={() => setDraft(saved)} className="text-sm px-3 py-2 rounded-lg border border-neutral-300">
              Discard changes
            </button>
          )}
          <button
            onClick={save}
            disabled={!dirty || saving}
            className="text-sm px-4 py-2 rounded-lg bg-neutral-900 text-white font-medium disabled:opacity-40"
          >
            {saving ? "Publishing…" : dirty ? "Publish changes" : "Published"}
          </button>
          <form action={logoutAction}>
            <button className="text-sm text-neutral-500 px-2 py-2">Sign out</button>
          </form>
        </div>
        {msg && (
          <div className={`px-4 py-2 text-sm ${msg.kind === "ok" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
            {msg.text} <button className="ml-2 underline" onClick={() => setMsg(null)}>Dismiss</button>
          </div>
        )}
        {storageWarning && (
          <div className="px-4 py-2 text-sm bg-amber-50 text-amber-900">
            Storage isn&apos;t connected yet, so changes and photos can&apos;t be saved. In Vercel: project → Storage → Create Blob store (public) → connect to this project → redeploy.
          </div>
        )}
        <nav className="flex gap-1 overflow-x-auto px-3 pb-2">
          {tabs.map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`whitespace-nowrap text-sm px-3 py-1.5 rounded-full ${tab === id ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100"} ${id === "preview" ? "lg:hidden" : ""}`}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <div className="lg:grid lg:grid-cols-[minmax(380px,520px)_1fr] lg:gap-0">
        <main className={`p-4 space-y-4 ${tab === "preview" ? "hidden lg:block" : ""}`}>
          {tab === "design" && <DesignPanel draft={draft} live={saved.theme} update={update} />}
          {tab === "colors" && <ColorsPanel draft={draft} update={update} />}
          {tab === "photos" && <PhotosPanel draft={draft} update={update} />}
          {tab === "about" && <AboutPanel draft={draft} update={update} />}
          {tab === "listings" && <ListingsPanel draft={draft} update={update} />}
          {tab === "areas" && <AreasPanel draft={draft} update={update} />}
          {tab === "reviews" && <ReviewsPanel draft={draft} update={update} />}
          {tab === "compliance" && <CompliancePanel draft={draft} update={update} isAdmin={isAdmin} />}
          {tab === "history" && isAdmin && (
            <HistoryPanel
              onRestored={(s) => {
                setSaved(s);
                setDraft(s);
                setMsg({ kind: "ok", text: "Restored. The live site now shows that version." });
              }}
            />
          )}
          {tab === "preview" && <p className="text-sm text-neutral-500">Preview is shown on the right.</p>}
        </main>
        <aside className={`${tab === "preview" ? "block" : "hidden"} lg:block lg:sticky lg:top-[108px] lg:h-[calc(100vh-108px)] p-4 lg:pl-0`}>
          <LivePreview draft={draft} />
        </aside>
      </div>
    </div>
  );
}

/* ---------------- shared UI ---------------- */

type Upd = (fn: (d: Settings) => Settings) => void;

function Card({ title, hint, children }: { title: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <section className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
      <div>
        <h2 className="font-semibold">{title}</h2>
        {hint && <p className="text-sm text-neutral-500 mt-1">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

function Field({ label, value, onChange, multiline, placeholder, disabled }: { label: string; value: string; onChange: (v: string) => void; multiline?: boolean; placeholder?: string; disabled?: boolean }) {
  const cls = "mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 disabled:bg-neutral-50 disabled:text-neutral-500";
  return (
    <label className="block">
      <span className="text-xs font-medium text-neutral-600">{label}</span>
      {multiline ? (
        <textarea className={cls} rows={4} value={value} placeholder={placeholder} disabled={disabled} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className={cls} value={value} placeholder={placeholder} disabled={disabled} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

function SmallBtn({ onClick, children, danger, disabled }: { onClick: () => void; children: ReactNode; danger?: boolean; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`text-xs px-2.5 py-1.5 rounded-md border disabled:opacity-30 ${danger ? "border-red-200 text-red-700" : "border-neutral-300 text-neutral-700"}`}
    >
      {children}
    </button>
  );
}

function move<T>(arr: T[], i: number, dir: -1 | 1): T[] {
  const j = i + dir;
  if (j < 0 || j >= arr.length) return arr;
  const out = [...arr];
  [out[i], out[j]] = [out[j], out[i]];
  return out;
}

/* ---------------- photos ---------------- */

async function compressImage(file: File): Promise<Blob> {
  const MAX = 2400;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not process image"))), "image/jpeg", 0.85),
  );
}

function PhotoSlot({ label, hint, url, slot, onChange }: { label: string; hint?: string; url: string | null; slot: string; onChange: (url: string | null) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function onFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setErr("");
    try {
      const blob = await compressImage(file);
      const fd = new FormData();
      fd.append("file", new File([blob], "photo.jpg", { type: "image/jpeg" }));
      fd.append("slot", slot);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Upload failed");
      onChange(json.url);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div className="flex gap-3 items-center">
      <div
        className="w-24 h-20 rounded-lg bg-neutral-200 bg-cover bg-center shrink-0 flex items-center justify-center text-[10px] text-neutral-500 text-center"
        style={url ? { backgroundImage: `url("${url}")` } : undefined}
      >
        {!url && "No photo"}
      </div>
      <div className="min-w-0 space-y-1">
        <p className="text-sm font-medium">{label}</p>
        {hint && <p className="text-xs text-neutral-500">{hint}</p>}
        <div className="flex gap-2 flex-wrap">
          <SmallBtn onClick={() => input.current?.click()} disabled={busy}>{busy ? "Uploading…" : url ? "Replace" : "Upload"}</SmallBtn>
          {url && <SmallBtn danger onClick={() => onChange(null)}>Remove</SmallBtn>}
        </div>
        {err && <p className="text-xs text-red-600">{err}</p>}
        <input ref={input} type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
      </div>
    </div>
  );
}

/* ---------------- panels ---------------- */

function DesignPanel({ draft, live, update }: { draft: Settings; live: ThemeId; update: Upd }) {
  return (
    <Card title="Choose a design" hint="All five designs use the same photos and text, so you can switch any time. Click Publish to make your choice live.">
      <div className="space-y-3">
        {THEME_IDS.map((id) => {
          const t = THEMES[id];
          const colors = resolveColors(draft, id);
          const selected = draft.theme === id;
          return (
            <div key={id} className={`rounded-xl border p-4 ${selected ? "border-neutral-900 ring-1 ring-neutral-900" : "border-neutral-200"}`}>
              <div className="flex items-start gap-3">
                <div className="flex -space-x-1 pt-1">
                  {Object.values(colors).slice(0, 4).map((c, i) => (
                    <span key={i} className="w-5 h-5 rounded-full border border-white shadow-sm" style={{ background: c }} />
                  ))}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium">
                    {t.name}
                    {live === id && <span className="ml-2 text-[10px] uppercase tracking-wide bg-green-100 text-green-800 px-1.5 py-0.5 rounded">Live</span>}
                    {selected && live !== id && <span className="ml-2 text-[10px] uppercase tracking-wide bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">Selected — not published</span>}
                  </p>
                  <p className="text-sm text-neutral-500">{t.tagline}</p>
                  <div className="flex gap-2 mt-3">
                    <SmallBtn onClick={() => update((d) => ({ ...d, theme: id }))} disabled={selected}>{selected ? "Selected" : "Use this design"}</SmallBtn>
                    <a href={`/preview/${id}`} target="_blank" className="text-xs px-2.5 py-1.5 rounded-md border border-neutral-300 text-neutral-700">Full-page preview ↗</a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-neutral-500">Full-page previews show the last published content. The preview panel shows your unsaved edits.</p>
    </Card>
  );
}

function ColorsPanel({ draft, update }: { draft: Settings; update: Upd }) {
  const t = THEMES[draft.theme];
  const colors = resolveColors(draft, draft.theme);
  const set = (key: string, v: string) =>
    update((d) => ({ ...d, colors: { ...d.colors, [d.theme]: { ...(d.colors[d.theme] ?? {}), [key]: v } } }));
  return (
    <Card title={`Colors · ${t.name}`} hint="Each design remembers its own colors. Pick a preset or any color.">
      {t.colors.map((c) => (
        <div key={c.key} className="flex items-center gap-3">
          <input type="color" value={colors[c.key]} onChange={(e) => set(c.key, e.target.value.toUpperCase())} className="w-10 h-10 rounded border border-neutral-300 p-0.5 bg-white" aria-label={c.label} />
          <div className="flex-1">
            <p className="text-sm font-medium">{c.label}</p>
            <p className="text-xs text-neutral-500 font-mono">{colors[c.key]}</p>
          </div>
          <div className="flex gap-1.5">
            {(c.options ?? []).map((o) => (
              <button key={o} title={o} onClick={() => set(c.key, o)} className={`w-6 h-6 rounded-full border ${colors[c.key] === o ? "ring-2 ring-neutral-900 ring-offset-1" : "border-neutral-300"}`} style={{ background: o }} />
            ))}
          </div>
        </div>
      ))}
      <SmallBtn onClick={() => update((d) => { const c = { ...d.colors }; delete c[d.theme]; return { ...d, colors: c }; })}>Reset to original colors</SmallBtn>
    </Card>
  );
}

function PhotosPanel({ draft, update }: { draft: Settings; update: Upd }) {
  const p = draft.photos;
  const set = (k: keyof Settings["photos"]) => (url: string | null) => update((d) => ({ ...d, photos: { ...d.photos, [k]: url } }));
  return (
    <>
      <Card title="Main photos" hint="Photos are resized and compressed automatically, so straight from a phone is fine. Landscape works best for the hero.">
        <PhotoSlot label="Hero (top of page)" hint="Wide, landscape. Twilight exterior or bright interior." url={p.hero} slot="hero" onChange={set("hero")} />
        <PhotoSlot label="Headshot" hint="Portrait. Plain background, good light." url={p.headshot} slot="headshot" onChange={set("headshot")} />
        <PhotoSlot label="Lifestyle photo" hint="Used by the Valley design (park or downtown Tracy)." url={p.lifestyle} slot="lifestyle" onChange={set("lifestyle")} />
        <PhotoSlot label="Recently sold home" hint="Used by the Valley design's 'Thinking of selling?' section." url={p.sold} slot="sold" onChange={set("sold")} />
      </Card>
      <p className="text-xs text-neutral-500 px-1">Listing and neighborhood photos are on their own tabs.</p>
    </>
  );
}

function AboutPanel({ draft, update }: { draft: Settings; update: Upd }) {
  const a = draft.agent;
  const set = (k: keyof Settings["agent"]) => (v: string) => update((d) => ({ ...d, agent: { ...d.agent, [k]: v } }));
  return (
    <Card title="About & contact" hint="Text in [brackets] is a placeholder. Replace it before launch.">
      <Field label="Name" value={a.name} onChange={set("name")} />
      <Field label="Phone (shown on site)" value={a.phone} onChange={set("phone")} placeholder="(209) 555-0123" />
      <Field label="Email (shown on site)" value={a.email} onChange={set("email")} placeholder="alex@alexbarraganhomes.com" />
      <Field label="Bio" value={a.bio} onChange={set("bio")} multiline />
      <Field label="Reply-time promise" value={a.replyPromise} onChange={set("replyPromise")} placeholder="< 1 hr" />
      <Field label="Intero profile link" value={a.interoProfileUrl} onChange={set("interoProfileUrl")} />
    </Card>
  );
}

function ListingsPanel({ draft, update }: { draft: Settings; update: Upd }) {
  const setL = (i: number, patch: Partial<Listing>) => update((d) => { d.listings[i] = { ...d.listings[i], ...patch }; return d; });
  return (
    <Card title="Featured listings" hint="Designs show the first 3 (Estate shows 4). Only feature homes you have the listing agent's permission to show.">
      {draft.listings.map((l, i) => (
        <div key={l.id} className="rounded-xl border border-neutral-200 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">#{i + 1}</p>
            <div className="flex gap-1.5">
              <SmallBtn onClick={() => update((d) => ({ ...d, listings: move(d.listings, i, -1) }))} disabled={i === 0}>↑</SmallBtn>
              <SmallBtn onClick={() => update((d) => ({ ...d, listings: move(d.listings, i, 1) }))} disabled={i === draft.listings.length - 1}>↓</SmallBtn>
              <SmallBtn danger onClick={() => update((d) => ({ ...d, listings: d.listings.filter((_, j) => j !== i) }))}>Remove</SmallBtn>
            </div>
          </div>
          <PhotoSlot label="Photo" url={l.photo} slot={`listing-${l.id}`} onChange={(photo) => setL(i, { photo })} />
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2"><Field label="Street address" value={l.address} onChange={(v) => setL(i, { address: v })} /></div>
            <Field label="Neighborhood" value={l.area} onChange={(v) => setL(i, { area: v })} />
            <Field label="Price" value={l.price} onChange={(v) => setL(i, { price: v })} />
            <Field label="Beds" value={l.beds} onChange={(v) => setL(i, { beds: v })} />
            <Field label="Baths" value={l.baths} onChange={(v) => setL(i, { baths: v })} />
            <Field label="Sq ft" value={l.sqft} onChange={(v) => setL(i, { sqft: v })} />
            <label className="block">
              <span className="text-xs font-medium text-neutral-600">Status</span>
              <select value={l.status} onChange={(e) => setL(i, { status: e.target.value })} className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm bg-white">
                {["For sale", "New", "Pending", "Sold"].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <div className="col-span-2"><Field label="Link (listing page)" value={l.url} onChange={(v) => setL(i, { url: v })} /></div>
          </div>
        </div>
      ))}
      <SmallBtn
        disabled={draft.listings.length >= 6}
        onClick={() => update((d) => ({ ...d, listings: [...d.listings, { id: uid(), address: "", area: "", price: "", beds: "", baths: "", sqft: "", status: "For sale", photo: null, url: d.compliance.teamUrl }] }))}
      >
        + Add listing
      </SmallBtn>
    </Card>
  );
}

function AreasPanel({ draft, update }: { draft: Settings; update: Upd }) {
  const setA = (i: number, patch: Partial<Area>) => update((d) => { d.areas[i] = { ...d.areas[i], ...patch }; return d; });
  return (
    <Card title="Neighborhoods" hint="Designs show 3–6 of these, in this order.">
      {draft.areas.map((ar, i) => (
        <div key={ar.id} className="rounded-xl border border-neutral-200 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1"><Field label="Name" value={ar.name} onChange={(v) => setA(i, { name: v })} /></div>
            <div className="flex gap-1.5 pt-4">
              <SmallBtn onClick={() => update((d) => ({ ...d, areas: move(d.areas, i, -1) }))} disabled={i === 0}>↑</SmallBtn>
              <SmallBtn onClick={() => update((d) => ({ ...d, areas: move(d.areas, i, 1) }))} disabled={i === draft.areas.length - 1}>↓</SmallBtn>
              <SmallBtn danger onClick={() => update((d) => ({ ...d, areas: d.areas.filter((_, j) => j !== i) }))}>✕</SmallBtn>
            </div>
          </div>
          <Field label="One-line description" value={ar.blurb} onChange={(v) => setA(i, { blurb: v })} />
          <PhotoSlot label="Photo" url={ar.photo} slot={`area-${ar.id}`} onChange={(photo) => setA(i, { photo })} />
        </div>
      ))}
      <SmallBtn disabled={draft.areas.length >= 8} onClick={() => update((d) => ({ ...d, areas: [...d.areas, { id: uid(), name: "", blurb: "", photo: null }] }))}>+ Add neighborhood</SmallBtn>
    </Card>
  );
}

function ReviewsPanel({ draft, update }: { draft: Settings; update: Upd }) {
  const setR = (i: number, patch: Partial<Review>) => update((d) => { d.reviews[i] = { ...d.reviews[i], ...patch }; return d; });
  return (
    <Card title="Reviews" hint={`Each is labeled "${draft.compliance.reviewLabel}". Only use reviews you have permission to post; swap in your own as you get them.`}>
      {draft.reviews.map((r, i) => (
        <div key={r.id} className="rounded-xl border border-neutral-200 p-4 space-y-3">
          <Field label="Review" value={r.quote} onChange={(v) => setR(i, { quote: v })} multiline />
          <div className="flex items-end gap-2">
            <div className="flex-1"><Field label="Client name" value={r.name} onChange={(v) => setR(i, { name: v })} /></div>
            <SmallBtn onClick={() => update((d) => ({ ...d, reviews: move(d.reviews, i, -1) }))} disabled={i === 0}>↑</SmallBtn>
            <SmallBtn danger onClick={() => update((d) => ({ ...d, reviews: d.reviews.filter((_, j) => j !== i) }))}>✕</SmallBtn>
          </div>
        </div>
      ))}
      <SmallBtn disabled={draft.reviews.length >= 6} onClick={() => update((d) => ({ ...d, reviews: [...d.reviews, { id: uid(), quote: "", name: "" }] }))}>+ Add review</SmallBtn>
    </Card>
  );
}

function CompliancePanel({ draft, update, isAdmin }: { draft: Settings; update: Upd; isAdmin: boolean }) {
  const c = draft.compliance;
  const set = (k: keyof Settings["compliance"]) => (v: string) => update((d) => ({ ...d, compliance: { ...d.compliance, [k]: v } }));
  const f = (k: keyof Settings["compliance"], label: string, multiline?: boolean) => (
    <Field key={k} label={label} value={c[k]} onChange={set(k)} multiline={multiline} disabled={!isAdmin} />
  );
  return (
    <Card
      title="Licensing, brokerage & team stats"
      hint={isAdmin ? "Required disclosures. Keep the team stats attributed to the team lead, not Alex." : "These fields are locked. Ask Matthew to change licensing or team details."}
    >
      {f("agentDre", "Alex's DRE license #")}
      {f("brokerageName", "Brokerage name")}
      {f("brokerageDre", "Brokerage DRE #")}
      {f("brokerageUrl", "Brokerage website")}
      {f("teamName", "Team name")}
      {f("teamUrl", "Team website")}
      {f("teamLeadName", "Team lead")}
      {f("officeAddress", "Office address")}
      {f("teamYears", "Team experience stat")}
      {f("teamLeadSales", "Team lead sales stat")}
      {f("statFootnote", "Stat footnote", true)}
      {f("listingDisclaimer", "Listing disclaimer", true)}
      {f("reviewLabel", "Review label")}
      {isAdmin && (
        <SmallBtn onClick={() => update((d) => ({ ...d, compliance: { ...DEFAULT_SETTINGS.compliance } }))}>Reset these to defaults</SmallBtn>
      )}
    </Card>
  );
}

function HistoryPanel({ onRestored }: { onRestored: (s: Settings) => void }) {
  const [versions, setVersions] = useState<VersionInfo[] | null>(null);
  const [err, setErr] = useState("");
  const [busy, start] = useTransition();
  useEffect(() => {
    listVersionsAction().then((r) => (r.ok ? setVersions(r.data) : setErr(r.error)));
  }, []);
  return (
    <Card title="Publish history" hint="Every publish is saved. Restoring makes that version live again (and adds it as a new entry, so you can undo the restore).">
      {err && <p className="text-sm text-red-600">{err}</p>}
      {!versions && !err && <p className="text-sm text-neutral-500">Loading…</p>}
      {versions?.length === 0 && <p className="text-sm text-neutral-500">Nothing published yet.</p>}
      <ul className="divide-y divide-neutral-100">
        {versions?.map((v, i) => (
          <li key={v.id} className="py-2.5 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm">{new Date(v.updatedAt).toLocaleString()} {i === 0 && <span className="text-[10px] uppercase bg-green-100 text-green-800 px-1.5 py-0.5 rounded ml-1">Live</span>}</p>
              <p className="text-xs text-neutral-500 truncate">{v.updatedBy} · {THEMES[v.theme]?.name ?? v.theme}</p>
            </div>
            {i > 0 && (
              <SmallBtn
                disabled={busy}
                onClick={() =>
                  start(async () => {
                    const r = await restoreVersionAction(v.id);
                    if (r.ok) {
                      onRestored(r.data);
                      const l = await listVersionsAction();
                      if (l.ok) setVersions(l.data);
                    } else setErr(r.error);
                  })
                }
              >
                Restore
              </SmallBtn>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ---------------- live preview ---------------- */

function LivePreview({ draft }: { draft: Settings }) {
  const box = useRef<HTMLDivElement>(null);
  const [device, setDevice] = useState<"desktop" | "phone">("desktop");
  const [boxW, setBoxW] = useState(800);
  useEffect(() => {
    if (!box.current) return;
    const ro = new ResizeObserver(([e]) => setBoxW(e.contentRect.width));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);
  const pageW = device === "desktop" ? 1280 : 390;
  const zoom = Math.min(1, boxW / pageW);

  return (
    <div className="h-full flex flex-col bg-white rounded-2xl shadow-sm overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-neutral-200 text-sm">
        <span className="font-medium mr-auto">Preview · {THEMES[draft.theme].name} <span className="text-neutral-400 font-normal">(includes unpublished edits)</span></span>
        {(["desktop", "phone"] as const).map((d) => (
          <button key={d} onClick={() => setDevice(d)} className={`px-2.5 py-1 rounded-md text-xs ${device === d ? "bg-neutral-900 text-white" : "text-neutral-600"}`}>
            {d === "desktop" ? "Desktop" : "Phone"}
          </button>
        ))}
      </div>
      <div ref={box} className="flex-1 overflow-auto bg-neutral-200 min-h-[70vh] lg:min-h-0">
        <div style={{ width: pageW, zoom, margin: "0 auto", background: "#fff" }}>
          <SiteRenderer s={draft} />
        </div>
      </div>
    </div>
  );
}
