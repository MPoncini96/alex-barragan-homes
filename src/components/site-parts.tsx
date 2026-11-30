import type { CSSProperties, ReactNode } from "react";
import { isPlaceholder } from "@/lib/defaults";

/** Photo slot: shows the uploaded image, or a labeled placeholder until one is uploaded. */
export function Ph({
  src,
  label,
  alt,
  style,
  className = "",
  children,
}: {
  src?: string | null;
  label: string;
  alt?: string;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
}) {
  const img: CSSProperties = src
    ? { backgroundImage: `url("${src}")`, backgroundSize: "cover", backgroundPosition: "center" }
    : {};
  return (
    <div
      className={`ph ${className}`}
      style={{ ...style, ...img }}
      role={src ? "img" : undefined}
      aria-label={src ? alt ?? label : undefined}
    >
      {!src && <span>{label}</span>}
      {children}
    </div>
  );
}

/** Responsive auto-fit grid columns that never overflow a phone screen. */
export const fit = (px: number) => `repeat(auto-fit, minmax(min(${px}px, 100%), 1fr))`;

export const telHref = (phone: string) =>
  isPlaceholder(phone) ? "#contact" : `tel:${phone.replace(/[^\d+]/g, "")}`;

export const mailHref = (email: string) => (isPlaceholder(email) ? "#contact" : `mailto:${email}`);

export function ThemeFonts({ href }: { href: string }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={href} precedence="default" />
    </>
  );
}

/** Hidden spam trap; real people never fill it in. */
export function Honeypot() {
  return (
    <input
      type="text"
      name="company"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }}
    />
  );
}

/** AB monogram (public/brand/ab-logo.png, transparent PNG, ~2:1). Decorative next to the name text. */
export function Logo({ height = 40, style }: { height?: number; style?: CSSProperties }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/brand/ab-logo.png" alt="" aria-hidden="true" width={Math.round(height * 1.99)} height={height} style={{ display: "block", height, width: "auto", flex: "none", ...style }} />
  );
}
