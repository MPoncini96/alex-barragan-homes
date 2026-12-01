"use client";

import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { Ph } from "./site-parts";

/**
 * Listing photo slot. One photo: a normal photo box. Several (main photo + "More photos" from /admin):
 * a swipeable strip with arrows and a 1/5 counter. Safe inside a link card (arrow clicks don't navigate).
 */
export function ListingPhotos({
  main,
  more,
  label,
  alt,
  style,
}: {
  main: string | null | undefined;
  more?: (string | null | undefined)[] | string | null;
  label: string;
  alt: string;
  style?: CSSProperties;
}) {
  const extra = Array.isArray(more) ? more : more ? [more] : [];
  const photos = [main, ...extra].filter((p): p is string => typeof p === "string" && p.trim() !== "");
  const strip = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  if (photos.length <= 1) return <Ph src={photos[0] ?? null} label={label} alt={alt} style={style} />;

  const go = (e: MouseEvent, d: number) => {
    e.preventDefault();
    e.stopPropagation();
    const el = strip.current;
    if (!el) return;
    const next = (idx + d + photos.length) % photos.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };
  const btn: CSSProperties = {
    position: "absolute", top: "50%", transform: "translateY(-50%)", width: 34, height: 34, borderRadius: "50%",
    border: 0, background: "rgba(0,0,0,.45)", color: "#fff", fontSize: 18, lineHeight: "34px", cursor: "pointer", padding: 0,
  };

  return (
    <div style={{ position: "relative", overflow: "hidden", ...style }}>
      <div
        ref={strip}
        onScroll={(e) => setIdx(Math.round(e.currentTarget.scrollLeft / Math.max(1, e.currentTarget.clientWidth)))}
        style={{ position: "absolute", inset: 0, display: "flex", overflowX: "auto", scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
      >
        {photos.map((src, i) => (
          <div
            key={src + i}
            role="img"
            aria-label={`${alt} (photo ${i + 1} of ${photos.length})`}
            style={{ flex: "0 0 100%", scrollSnapAlign: "start", backgroundImage: `url("${src}")`, backgroundSize: "cover", backgroundPosition: "center" }}
          />
        ))}
      </div>
      <button type="button" aria-label="Previous photo" onClick={(e) => go(e, -1)} style={{ ...btn, left: 10 }}>‹</button>
      <button type="button" aria-label="Next photo" onClick={(e) => go(e, 1)} style={{ ...btn, right: 10 }}>›</button>
      <span style={{ position: "absolute", right: 10, bottom: 10, background: "rgba(0,0,0,.55)", color: "#fff", fontSize: 12, padding: "3px 8px", borderRadius: 999 }}>
        {idx + 1} / {photos.length}
      </span>
    </div>
  );
}
