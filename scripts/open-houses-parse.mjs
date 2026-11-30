// Pure parser for an Intero city open-house search page. No dependencies so it can also run in a browser for testing.

const decode = (s = "") =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();

const listingId = (url = "") => (url.match(/\/details\/(\d+)\//) || [])[1] || null;

/** Shift a naive "YYYY-MM-DDTHH:MM:SS" string by whole hours. */
function shiftIso(iso, hours) {
  const m = iso?.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?/);
  if (!m) return iso;
  const t = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4] + hours, +m[5], +(m[6] || 0)));
  return t.toISOString().slice(0, 19);
}

/** Start time from a card banner like "Open House Dec 5 at 1:00PM - 4:00PM PST" → minutes after midnight. */
function bannerStartMinutes(banner = "") {
  const m = banner.match(/at\s+(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!m) return null;
  return ((+m[1] % 12) + (/pm/i.test(m[3]) ? 12 : 0)) * 60 + +m[2];
}

/** Text of the first element in `chunk` whose class list contains `cls`. */
function byClass(chunk, cls) {
  const re = new RegExp(`<([a-z0-9]+)[^>]*class="[^"]*\\b${cls}\\b[^"]*"[^>]*>([\\s\\S]*?)</\\1>`, "i");
  const m = chunk.match(re);
  return m ? decode(m[2]) : "";
}
function allByClass(chunk, cls) {
  const re = new RegExp(`<([a-z0-9]+)[^>]*class="[^"]*\\b${cls}\\b[^"]*"[^>]*>([\\s\\S]*?)</\\1>`, "gi");
  return [...chunk.matchAll(re)].map((m) => decode(m[2]));
}

/**
 * @returns {{ id, url, address, city, zip, price, status, type, beds, baths, sqft, photo, banner, start, end }[]}
 */
export function parseCityPage(html, baseUrl = "https://www.intero.com") {
  // 1) schema.org Events: reliable address / time / photo / link
  const events = new Map();
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    let data;
    try {
      data = JSON.parse(m[1]);
    } catch {
      continue;
    }
    for (const e of Array.isArray(data) ? data : [data]) {
      if (e?.["@type"] !== "Event" || !e.url) continue;
      const id = listingId(e.url);
      if (!id) continue;
      const a = e.location?.address ?? {};
      const prev = events.get(id);
      const slot = { start: e.startDate, end: e.endDate };
      if (prev) prev.slots.push(slot);
      else
        events.set(id, {
          id,
          url: e.url,
          address: a.streetAddress ?? e.location?.name ?? "",
          city: a.addressLocality ?? "",
          zip: a.postalCode ?? "",
          photo: e.image ?? null,
          slots: [slot],
        });
    }
  }

  // 2) Listing cards: price / beds / baths / sqft / banner / better photo URL
  const cards = new Map();
  const tags = [...html.matchAll(/<a\b[^>]*\bprop-link\b[^>]*>/gi)];
  for (let i = 0; i < tags.length; i++) {
    const tag = tags[i][0];
    const part = html.slice(tags[i].index + tag.length, tags[i + 1]?.index ?? html.length);
    const href = (tag.match(/href="([^"]+)"/) || [])[1] || "";
    const id = listingId(href);
    if (!id || cards.has(id)) continue;
    const chunk = part.slice(0, 6000);
    const info = allByClass(chunk, "info").join(" ");
    const pick = (re) => (info.match(re) || [])[1] || "";
    const lazy = (chunk.match(/data-lazy="([^"]+)"/) || [])[1];
    cards.set(id, {
      url: new URL(href.replace(/&amp;/g, "&"), baseUrl).href,
      price: byClass(chunk, "price"),
      status: byClass(chunk, "status"),
      banner: byClass(chunk, "banner"),
      addressLines: allByClass(chunk, "address"),
      type: pick(/^\s*([A-Za-z][A-Za-z /-]+?)\s+\d/),
      beds: pick(/([\d.]+)\s*Beds?/i),
      baths: pick(/([\d.]+)\s*Baths?/i),
      sqft: pick(/([\d,]+)\s*sq\s*ft/i),
      photo: lazy ? lazy.replace(/&amp;/g, "&") : null,
    });
  }

  // 3) Merge (events are the source of truth for which homes have open houses)
  const out = [];
  for (const [id, ev] of events) {
    const c = cards.get(id) ?? {};
    // Some open houses come through in UTC without a "Z". The card banner is always Pacific time,
    // so if the first slot is 7-8 hours off from the banner, shift every slot of that listing back.
    const shown = bannerStartMinutes(c.banner);
    const first = ev.slots[0]?.start?.match(/T(\d{2}):(\d{2})/);
    if (shown !== null && first) {
      const diffH = Math.round((((+first[1] * 60 + +first[2] - shown) % 1440) + 1440) % 1440 / 60);
      if (diffH === 7 || diffH === 8) ev.slots = ev.slots.map((sl) => ({ start: shiftIso(sl.start, -diffH), end: shiftIso(sl.end, -diffH) }));
    }
    const cityLine = (c.addressLines?.[1] || "").match(/^([^,]+),\s*CA\s*(\d{5})?/i);
    for (const slot of ev.slots) {
      out.push({
        id: `${id}-${slot.start}`,
        listingId: id,
        url: c.url || ev.url,
        address: ev.address || c.addressLines?.[0] || "",
        city: ev.city || cityLine?.[1] || "",
        zip: ev.zip || cityLine?.[2] || "",
        price: c.price || "",
        status: c.status || "",
        type: c.type || "",
        beds: c.beds || "",
        baths: c.baths || "",
        sqft: c.sqft || "",
        photo: c.photo || ev.photo || null,
        start: slot.start,
        end: slot.end,
      });
    }
  }
  return out;
}
