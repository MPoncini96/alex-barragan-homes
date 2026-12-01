import type { Settings } from "./types";

const TEAM_URL = "https://www.thebarraganteam.com";

export const DEFAULT_SETTINGS: Settings = {
  versionId: "default",
  updatedAt: "",
  updatedBy: "",
  theme: "noir",
  colors: {},
  agent: {
    name: "Alex Barragan",
    phone: "[(209) XXX-XXXX]",
    email: "[alex@alexbarraganhomes.com]",
    bio: "[Alex's story — two or three sentences on growing up in or around Tracy, why he got into real estate, and how he works with clients.]",
    teamBlurb: "Alex is part of Team Barragan at Intero Real Estate, led by Juan Barragan. You get a new agent's hustle and fast replies, with two decades of team experience behind every deal. Se habla español.",
    replyPromise: "< 1 hr",
    interoProfileUrl: "https://www.intero.com",
  },
  photos: { hero: null, headshot: null, lifestyle: null, sold: null },
  listings: [
    { id: "l1", address: "[Street address]", area: "Tracy Hills", price: "[$X,XXX,XXX]", beds: "[X]", baths: "[X]", sqft: "[X,XXX]", status: "For sale", photo: null, url: TEAM_URL },
    { id: "l2", address: "[Street address]", area: "Ellis", price: "[$XXX,XXX]", beds: "[X]", baths: "[X]", sqft: "[X,XXX]", status: "For sale", photo: null, url: TEAM_URL },
    { id: "l3", address: "[Street address]", area: "Mountain House", price: "[$XXX,XXX]", beds: "[X]", baths: "[X]", sqft: "[X,XXX]", status: "Sold", photo: null, url: TEAM_URL },
    { id: "l4", address: "[Street address]", area: "Downtown Tracy", price: "[$XXX,XXX]", beds: "[X]", baths: "[X]", sqft: "[X,XXX]", status: "Sold", photo: null, url: TEAM_URL },
  ],
  areas: [
    { id: "a1", name: "Tracy Hills", blurb: "[One-line description of the community.]", photo: null },
    { id: "a2", name: "Ellis", blurb: "[One-line description of the community.]", photo: null },
    { id: "a3", name: "Downtown Tracy", blurb: "[One-line description of the community.]", photo: null },
    { id: "a4", name: "Mountain House", blurb: "[One-line description of the community.]", photo: null },
    { id: "a5", name: "Lathrop", blurb: "[One-line description of the community.]", photo: null },
    { id: "a6", name: "Manteca", blurb: "[One-line description of the community.]", photo: null },
  ],
  reviews: [
    { id: "r1", quote: "[Team Barragan client review, used with permission until Alex has his own.]", name: "[Client name]" },
    { id: "r2", quote: "[Team Barragan client review #2]", name: "[Client name]" },
    { id: "r3", quote: "[Team Barragan client review #3]", name: "[Client name]" },
  ],
  hero: { eyebrow: "", headline: "", subtext: "" },
  openHouses: {
    enabled: true,
    title: "Open houses near Manteca",
    intro: "Upcoming open houses within about 30 miles of Manteca — from Lodi and Stockton to Tracy, Modesto and Patterson. See one you like? Text me and I'll meet you there.",
    cities: [
      { name: "Manteca", miles: "0" },
      { name: "Lathrop", miles: "6" },
      { name: "Ripon", miles: "7" },
      { name: "Salida", miles: "11" },
      { name: "Escalon", miles: "12" },
      { name: "Stockton", miles: "13" },
      { name: "Tracy", miles: "14" },
      { name: "Modesto", miles: "16" },
      { name: "Riverbank", miles: "18" },
      { name: "Ceres", miles: "20" },
      { name: "Mountain House", miles: "22" },
      { name: "Oakdale", miles: "22" },
      { name: "Lodi", miles: "26" },
      { name: "Turlock", miles: "28" },
      { name: "Patterson", miles: "30" },
    ],
  },
  story: {
    "tagline": "Your next home starts in Manteca.",
    "lines": [
      {
        "text": "Alex grew up in Manteca."
      },
      {
        "text": "Soccer kid. Manteca High tennis standout. Varsity kicker."
      },
      {
        "text": "Then rugby at Stanislaus State."
      },
      {
        "text": "Today: husband, father of three, faith first."
      },
      {
        "text": "Now that competitive drive goes into your deal."
      }
    ],
    "steps": [
      {
        "title": "Before",
        "text": "We figure out what you really need, and where it makes sense to look."
      },
      {
        "title": "During",
        "text": "Tours, offers, and hard negotiating on price and terms."
      },
      {
        "title": "Closing",
        "text": "Inspections, appraisal, and paperwork handled, with updates by text."
      },
      {
        "title": "After",
        "text": "Still your guy for contractors, questions, and the next move."
      }
    ]
  },
  compliance: {
    agentDre: "02451273",
    brokerageName: "Intero Real Estate Services",
    brokerageDre: "[Brokerage]",
    brokerageUrl: "https://www.intero.com",
    teamName: "Team Barragan",
    teamUrl: TEAM_URL,
    teamLeadName: "Juan Barragan",
    officeAddress: "118 E. 11th Street, Tracy, CA 95376",
    teamYears: "20+ yrs",
    teamLeadSales: "169",
    statFootnote: "Closed sales by Juan Barragan, Team Barragan lead, over the last 5 years. Not Alex's individual production.",
    listingDisclaimer: "Listings offered by Team Barragan, Intero Real Estate Services. Shown with the listing agent's permission.",
    reviewLabel: "Team Barragan client",
    openHouseDisclaimer: "Open house information from Intero Real Estate Services (intero.com) and the MLS. Listings may be offered by other brokerages. Information is deemed reliable but not guaranteed; confirm times before visiting.",
  },
};

/** Merge a stored (possibly older/partial) settings object over the defaults. */
export function normalizeSettings(raw: unknown): Settings {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<Settings>;
  const d = DEFAULT_SETTINGS;
  return {
    ...d,
    ...r,
    colors: { ...(r.colors ?? {}) },
    agent: { ...d.agent, ...(r.agent ?? {}) },
    photos: { ...d.photos, ...(r.photos ?? {}) },
    compliance: { ...d.compliance, ...(r.compliance ?? {}) },
    listings: Array.isArray(r.listings) ? r.listings : d.listings,
    areas: Array.isArray(r.areas) ? r.areas : d.areas,
    reviews: Array.isArray(r.reviews) ? r.reviews : d.reviews,
    story: {
      ...d.story,
      ...(r.story ?? {}),
      lines: Array.isArray(r.story?.lines) ? r.story.lines : d.story.lines,
      steps: Array.isArray(r.story?.steps) ? r.story.steps : d.story.steps,
    },
    hero: { ...d.hero, ...(r.hero ?? {}) },
    openHouses: {
      ...d.openHouses,
      ...(r.openHouses ?? {}),
      cities: Array.isArray(r.openHouses?.cities) ? r.openHouses.cities : d.openHouses.cities,
    },
    theme: r.theme ?? d.theme,
  };
}

/** True for "[placeholder]" text that hasn't been filled in yet. */
export function isPlaceholder(v: string | null | undefined): boolean {
  return !v || v.trim().startsWith("[");
}
