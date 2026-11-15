import type { Metadata } from "next";
import "./globals.css";

const live = process.env.SITE_LIVE === "true";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://alexbarraganhomes.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Alex Barragan | Tracy, CA Real Estate Agent · Team Barragan, Intero",
    template: "%s | Alex Barragan Homes",
  },
  description:
    "Bilingual (English/Spanish) real estate agent in Tracy, CA, with Team Barragan at Intero Real Estate. Buy, sell or relocate in Tracy, Mountain House, Lathrop and Manteca.",
  openGraph: {
    type: "website",
    siteName: "Alex Barragan Homes",
    locale: "en_US",
  },
  // Stays out of Google until SITE_LIVE=true is set in Vercel (after Intero/Juan approve the site).
  robots: live ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
