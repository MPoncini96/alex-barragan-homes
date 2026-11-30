import { getPublishedSettings } from "@/lib/settings";
import { isPlaceholder } from "@/lib/defaults";
import { SiteRenderer } from "@/themes";

export default async function Home() {
  const s = await getPublishedSettings();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: s.agent.name,
    ...(isPlaceholder(s.agent.phone) ? {} : { telephone: s.agent.phone }),
    ...(isPlaceholder(s.agent.email) ? {} : { email: s.agent.email }),
    ...(s.photos.headshot ? { image: s.photos.headshot } : {}),
    knowsLanguage: ["en", "es"],
    areaServed: (s.areas.length ? s.areas.map((a) => a.name) : s.openHouses.cities.map((c) => c.name)).map((n) => `${n}, CA`),
    memberOf: { "@type": "Organization", name: s.compliance.teamName, url: s.compliance.teamUrl },
    parentOrganization: { "@type": "RealEstateAgent", name: s.compliance.brokerageName },
    address: {
      "@type": "PostalAddress",
      streetAddress: s.compliance.officeAddress.split(",")[0],
      addressLocality: "Tracy",
      addressRegion: "CA",
      postalCode: "95376",
      addressCountry: "US",
    },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteRenderer s={s} />
    </main>
  );
}
