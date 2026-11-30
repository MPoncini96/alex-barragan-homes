"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Gold-dust particle drawing. Samples each source image into a cloud of points and morphs
 * between them when `active` changes. Images must be same-origin (/brand, /uploads).
 * Falls back to a still glow when the user prefers reduced motion.
 */
type Pt = { x: number; y: number; tx: number; ty: number; a: number; ta: number; s: number };

const COUNT = 3400;

async function sample(src: string, w: number, h: number, mode: "alpha" | "photo"): Promise<{ x: number; y: number; a: number }[]> {
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  await img.decode();
  const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight) * 0.92;
  const dw = Math.max(1, Math.round(img.naturalWidth * scale));
  const dh = Math.max(1, Math.round(img.naturalHeight * scale));
  // Work on a small copy: it smooths out texture (grass, leaves) so the drawing keeps the big shapes.
  const k = mode === "photo" ? Math.min(1, 240 / dw) : 1;
  const sw = Math.max(1, Math.round(dw * k));
  const sh = Math.max(1, Math.round(dh * k));
  const c = document.createElement("canvas");
  c.width = sw;
  c.height = sh;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, sw, sh);
  const { data } = ctx.getImageData(0, 0, sw, sh);
  const ox = (w - dw) / 2;
  const oy = (h - dh) / 2;
  const out: { x: number; y: number; a: number }[] = [];
  const lum = new Float32Array(sw * sh);
  for (let i = 0; i < sw * sh; i++) lum[i] = (0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) / 255;
  // Photos are drawn by their edges (Sobel gradient), which reads like a sketch; logos by their opaque pixels.
  let weight: Float32Array;
  if (mode === "photo") {
    weight = new Float32Array(sw * sh);
    const W = sw;
    for (let y = 1; y < sh - 1; y++)
      for (let x = 1; x < sw - 1; x++) {
        const i = y * W + x;
        const gx = lum[i - W + 1] + 2 * lum[i + 1] + lum[i + W + 1] - lum[i - W - 1] - 2 * lum[i - 1] - lum[i + W - 1];
        const gy = lum[i + W - 1] + 2 * lum[i + W] + lum[i + W + 1] - lum[i - W - 1] - 2 * lum[i - W] - lum[i - W + 1];
        const ex = Math.min(x, sw - x) / (sw * 0.12);
        const ey = Math.min(y, sh - y) / (sh * 0.12);
        weight[i] = Math.hypot(gx, gy) * Math.min(1, ex, ey);
      }
    const sorted = Array.from(weight).filter((v) => v > 0).sort((a, b) => a - b);
    const ref = sorted[Math.floor(sorted.length * 0.93)] || 1;
    for (let i = 0; i < weight.length; i++) weight[i] = Math.min(1, weight[i] / ref) ** 1.8;
  } else {
    weight = new Float32Array(sw * sh);
    for (let i = 0; i < sw * sh; i++) weight[i] = data[i * 4 + 3] / 255;
  }
  let guard = 0;
  while (out.length < COUNT && guard++ < COUNT * 80) {
    const x = (Math.random() * sw) | 0;
    const y = (Math.random() * sh) | 0;
    const i = y * sw + x;
    if (Math.random() < weight[i]) out.push({ x: ox + (x + Math.random()) / k, y: oy + (y + Math.random()) / k, a: mode === "alpha" ? 0.55 + lum[i] * 0.45 : 0.45 + weight[i] * 0.55 });
  }
  return out;
}

export function DustCanvas({
  sources,
  active = 0,
  style,
  className,
}: {
  sources: { src: string; mode: "alpha" | "photo" }[];
  active?: number;
  style?: CSSProperties;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const state = useRef<{ pts: Pt[]; targets: { x: number; y: number; a: number }[][]; w: number; h: number }>({ pts: [], targets: [], w: 0, h: 0 });
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
    const t = state.current.targets[active];
    if (!t?.length) return;
    state.current.pts.forEach((p, i) => {
      const q = t[i % t.length];
      p.tx = q.x + (Math.random() - 0.5) * 1.5;
      p.ty = q.y + (Math.random() - 0.5) * 1.5;
      p.ta = q.a;
    });
  }, [active]);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gold = getComputedStyle(canvas).getPropertyValue("--accent").trim() || "#D6AE4E";
    let raf = 0;
    let alive = true;

    async function setup() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      const w = Math.max(1, r.width);
      const h = Math.max(1, r.height);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const targets = await Promise.all(sources.map((s) => sample(s.src, w, h, s.mode).catch(() => [])));
      if (!alive) return;
      const first = targets[activeRef.current] ?? targets[0] ?? [];
      const pts: Pt[] = Array.from({ length: COUNT }, (_, i) => {
        const q = first[i % Math.max(1, first.length)] ?? { x: w / 2, y: h / 2, a: 0.5 };
        return {
          x: reduce ? q.x : Math.random() * w,
          y: reduce ? q.y : Math.random() * h,
          tx: q.x,
          ty: q.y,
          a: 0,
          ta: q.a,
          s: Math.random() < 0.12 ? 2.2 : 1.3,
        };
      });
      state.current = { pts, targets, w, h };
    }

    function frame(t: number) {
      const { pts, w, h } = state.current;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = gold;
      for (const p of pts) {
        const k = reduce ? 1 : 0.06;
        p.x += (p.tx - p.x) * k + (reduce ? 0 : Math.sin(t / 900 + p.ty) * 0.15);
        p.y += (p.ty - p.y) * k + (reduce ? 0 : Math.cos(t / 1100 + p.tx) * 0.15);
        p.a += (p.ta - p.a) * 0.05;
        ctx.globalAlpha = p.a;
        ctx.fillRect(p.x, p.y, p.s, p.s);
      }
      ctx.globalAlpha = 1;
      if (!reduce || pts.some((p) => Math.abs(p.ta - p.a) > 0.01)) raf = requestAnimationFrame(frame);
    }

    setup().then(() => {
      if (alive) raf = requestAnimationFrame(frame);
    });
    let resizeTimer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => setup(), 200);
    });
    ro.observe(canvas);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
    // sources are static for a page load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} style={{ display: "block", width: "100%", height: "100%", ...style }} />;
}

/**
 * The "one line per screen" story. Each line takes a screen; the drawing on the side morphs as
 * the reader scrolls. `visualFor[i]` picks which source the drawing shows for line i.
 */
export function StoryScroller({
  lines,
  sources,
  visualFor,
  after,
}: {
  lines: string[];
  sources: { src: string; mode: "alpha" | "photo" }[];
  visualFor: number[];
  after?: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "-40% 0px -40% 0px" });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [lines.length]);

  return (
    <div className="st-story" ref={root}>
      <div className="st-story-visual">
        <DustCanvas sources={sources} active={visualFor[active] ?? 0} />
      </div>
      <div className="st-story-lines">
        {lines.map((l, i) => (
          <div key={i} data-i={i} ref={(el) => { refs.current[i] = el; }} className={`st-line${i === active ? " is-on" : ""}`}>
            <p>{l}</p>
          </div>
        ))}
        {after}
      </div>
      <ol className={`st-dots${inView ? " is-shown" : ""}`} aria-hidden="true">
        {lines.map((_, i) => (
          <li key={i} className={i === active ? "is-on" : ""} />
        ))}
      </ol>
    </div>
  );
}
