export const THEME_IDS = ["noir", "gallery", "estate", "statement", "valley", "story"] as const;
export type ThemeId = (typeof THEME_IDS)[number];

export function isThemeId(v: unknown): v is ThemeId {
  return typeof v === "string" && (THEME_IDS as readonly string[]).includes(v);
}

export type Listing = {
  id: string;
  address: string;
  area: string;
  price: string;
  beds: string;
  baths: string;
  sqft: string;
  status: string; // "For sale" | "New" | "Pending" | "Sold" ...
  photo: string | null;
  /** Extra photos (shown as a swipeable strip on the card). */
  morePhotos?: string[];
  url: string;
};

export type Area = {
  id: string;
  name: string;
  blurb: string;
  photo: string | null;
};

export type Review = {
  id: string;
  quote: string;
  name: string;
};

export type OpenHouseCity = {
  name: string;
  /** Approximate driving distance from Manteca, shown on the card. */
  miles: string;
};

export type OpenHouses = {
  enabled: boolean;
  title: string;
  intro: string;
  cities: OpenHouseCity[];
};

/** Content for the "Story" design: entrance line, one-line-per-screen story, and the four "how" panels. */
export type Story = {
  tagline: string;
  lines: { text: string }[];
  steps: { title: string; text: string }[];
};

/** Hero text. Empty fields fall back to each design's own wording. */
export type Hero = {
  eyebrow: string;
  headline: string;
  subtext: string;
};

export type Settings = {
  /** Version id of the saved snapshot this came from ("default" if never saved). */
  versionId: string;
  updatedAt: string;
  updatedBy: string;
  theme: ThemeId;
  /** Per-theme color overrides. Missing keys fall back to the theme's defaults. */
  colors: Partial<Record<ThemeId, Record<string, string>>>;
  agent: {
    name: string;
    phone: string;
    email: string;
    bio: string;
    /** Second About paragraph (team / brokerage). Leave empty to hide. */
    teamBlurb: string;
    replyPromise: string;
    interoProfileUrl: string;
  };
  photos: {
    hero: string | null;
    headshot: string | null;
    lifestyle: string | null;
    sold: string | null;
  };
  listings: Listing[];
  areas: Area[];
  reviews: Review[];
  hero: Hero;
  openHouses: OpenHouses;
  story: Story;
  /** Admin-only fields: licensing, brokerage and attributed team stats. */
  compliance: {
    agentDre: string;
    brokerageName: string;
    brokerageDre: string;
    brokerageUrl: string;
    teamName: string;
    teamUrl: string;
    teamLeadName: string;
    officeAddress: string;
    teamYears: string;
    teamLeadSales: string;
    statFootnote: string;
    listingDisclaimer: string;
    reviewLabel: string;
    /** Shown under the open-house listings. */
    openHouseDisclaimer: string;
  };
};

export type Role = "admin" | "editor";

export type VersionInfo = {
  id: string;
  updatedAt: string;
  updatedBy: string;
  theme: ThemeId;
};
