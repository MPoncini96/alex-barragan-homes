// Fetches Intero open houses for the cities listed in content/site.json and writes
// content/open-houses.json. Runs in the GitHub Pages workflow before each build.
// If Intero blocks us or the layout changes, it exits without touching the file,
// and the site falls back to the city links.
import { readFile, writeFile } from "node:fs/promises";
import { parseCityPage } from "./open-houses-parse.mjs";

const SITE = "content/site.json";
const OUT = "content/open-houses.json";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const slug = (city) => encodeURIComponent(city.trim().replace(/\s+/g, "-"));

/** "Now" as a naive Pacific-time ISO string, to compare with Intero's naive local times. */
function pacificNowIso() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Los_Angeles",
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
    }).formatToParts(new Date()).map((p) => [p.type, p.value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}`;
}

const site = JSON.parse(await readFile(SITE, "utf8"));
const cities = (site.openHouses?.cities ?? []).map((c) => ({ name: c.name, miles: Number(c.miles) || 0 }));
if (!cities.length) {
  console.log("No cities configured; nothing to fetch.");
  process.exit(0);
}

const all = [];
const failures = [];
for (const c of cities) {
  const url = `https://www.intero.com/realestate/search/city/${slug(c.name)}/CA/open-houses`;
  try {
    const res = await fetch(url, { headers: { "user-agent": UA, accept: "text/html", "accept-language": "en-US,en" } });
    const html = await res.text();
    if (!res.ok || /cf-chl|challenge-platform|Just a moment/i.test(html.slice(0, 5000))) {
      failures.push(`${c.name}: HTTP ${res.status}${res.ok ? " (bot challenge)" : ""}`);
    } else {
      const found = parseCityPage(html).map((h) => ({ ...h, city: c.name, miles: c.miles }));
      console.log(`${c.name}: ${found.length} open house slot(s)`);
      all.push(...found);
    }
  } catch (err) {
    failures.push(`${c.name}: ${err.message}`);
  }
  await sleep(1500); // be polite
}

if (failures.length) console.warn(`::warning::Open-house fetch problems:\n${failures.join("\n")}`);
if (failures.length === cities.length) {
  console.warn("::warning::Every city failed; keeping the existing content/open-houses.json.");
  process.exit(0);
}

const now = pacificNowIso();
const seen = new Set();
const homes = all
  .filter((h) => h.end && h.end >= now)
  .filter((h) => (seen.has(h.id) ? false : seen.add(h.id)))
  .sort((a, b) => a.start.localeCompare(b.start) || a.miles - b.miles);

await writeFile(OUT, JSON.stringify({ fetchedAt: new Date().toISOString(), source: "intero.com", homes }, null, 2) + "\n");
console.log(`Wrote ${homes.length} upcoming open house(s) to ${OUT}.`);
