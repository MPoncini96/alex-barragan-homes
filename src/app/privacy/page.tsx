import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedSettings } from "@/lib/settings";
import { isPlaceholder } from "@/lib/defaults";

export const metadata: Metadata = { title: "Privacy policy" };

// NOTE: starter template — have Intero's compliance office review before launch.
export default async function Privacy() {
  const s = await getPublishedSettings();
  const { agent: a, compliance: c } = s;
  const p = { margin: "0 0 16px", lineHeight: 1.7 } as const;
  const h = { margin: "36px 0 12px", fontSize: 20 } as const;
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "64px 24px", fontFamily: "system-ui, sans-serif", color: "#1a1a1a" }}>
      <p><Link href="/">← Back to home</Link></p>
      <h1 style={{ fontSize: 36 }}>Privacy policy</h1>
      <p style={p}>This site is operated by {a.name}, a real estate agent with {c.teamName} at {c.brokerageName} ({c.officeAddress}). This policy explains what we collect when you use the site and how we use it.</p>

      <h2 style={h}>What we collect</h2>
      <p style={p}>When you fill out a form, we collect what you enter: typically your name, email, phone number, property address and message. We also collect basic, non-identifying usage data (such as pages visited and browser type) through our hosting provider.</p>

      <h2 style={h}>How we use it</h2>
      <p style={p}>We use your information only to respond to your inquiry and provide real estate services you ask about, such as a home valuation or showing. With your permission we may follow up by phone, text or email. You can ask us to stop at any time.</p>

      <h2 style={h}>Sharing</h2>
      <p style={p}>We do not sell your personal information. We may share it with {c.teamName} and {c.brokerageName} to serve you, and with service providers that help us run the site and deliver messages (for example, our hosting and email providers), only as needed to do so, or when required by law.</p>

      <h2 style={h}>Your California privacy rights</h2>
      <p style={p}>California residents may request access to, correction of, or deletion of the personal information we hold about them. To make a request, contact us using the details below. We will not discriminate against you for exercising these rights.</p>

      <h2 style={h}>Text messages</h2>
      <p style={p}>If you give us your mobile number, you agree we may text you about your inquiry. Message and data rates may apply. Reply STOP to opt out at any time.</p>

      <h2 style={h}>Contact</h2>
      <p style={p}>{a.name} · {a.phone} · {a.email}<br />Real Estate Agent, DRE #{c.agentDre} · {c.brokerageName}{!isPlaceholder(c.brokerageDre) && <>, DRE #{c.brokerageDre}</>}</p>

      <p style={{ ...p, marginTop: 40, fontSize: 13, color: "#666" }}>Equal Housing Opportunity.</p>
    </main>
  );
}
