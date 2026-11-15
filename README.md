# Alex Barragan Homes

Website for Alex Barragan, real estate agent with Team Barragan at Intero Real Estate (Tracy, CA).
Next.js 16 on Vercel. One set of content, five switchable designs, and a phone-friendly portal at `/admin`.

## What's here

| Path | What it is |
|---|---|
| `/` | The live site, in whichever design is published |
| `/preview/noir` … `/preview/valley` | Any design with the current content (not indexed) |
| `/admin` | Portal: pick a design, change colors, upload photos, edit text, listings, neighborhoods and reviews, then **Publish** |
| `/privacy` | Privacy policy (starter template, have Intero review it) |
| `/api/lead` | Form submissions → email to Alex (Resend) |

**Designs:** Noir, Gallery, Estate, Statement, Valley (`src/themes/`). Each remembers its own colors.

**Roles:** `ADMIN_PASSWORD` (Matthew) can edit everything, including licensing/brokerage fields and team stats, and can restore old versions from **History**. `EDITOR_PASSWORD` (Alex) can edit everything except those locked fields.

**Storage:** every publish is saved as a snapshot in Vercel Blob (`settings/v-<time>.json`, last 50 kept). Photos go to `photos/` in the same store, after being resized to 2400px and compressed in the browser.

## Vercel setup (one time)

1. **Import the repo:** vercel.com/new → import `MPoncini96/alex-barragan-homes` → Deploy.
2. **Blob storage:** Project → **Storage** → Create → **Blob** → access **Public** → connect to this project (all environments). This adds `BLOB_READ_WRITE_TOKEN`.
3. **Environment variables** (Project → Settings → Environment Variables), see `.env.example`:
   - `ADMIN_PASSWORD`, `EDITOR_PASSWORD`: long, different passwords
   - `SESSION_SECRET`: random 32+ characters (e.g. `openssl rand -base64 32`)
   - `RESEND_API_KEY`, `LEAD_TO_EMAIL`: for lead emails (free account at resend.com). Until then, leads are still logged in Vercel → Logs.
   - `LEAD_FROM_EMAIL`: after verifying the domain in Resend
4. **Redeploy** (Deployments → ⋯ → Redeploy) so the new variables take effect.
5. When Alex buys **alexbarraganhomes.com**: Project → Settings → Domains → add it, then set `SITE_LIVE=true` and redeploy so Google can index it.

## Before launch

- Fill every `[bracketed]` placeholder in the portal (phone, email, bio, DRE numbers, listings, reviews).
- Have Juan confirm the team stats (20+ years, 169 sales), and get his or Intero's OK to use team listings and reviews.
- Have Intero's office approve the site (logo and disclaimer rules) and review `/privacy`.

## Local development

```bash
npm install
cp .env.example .env.local   # set ADMIN_PASSWORD / EDITOR_PASSWORD at least
npm run dev                  # http://localhost:3000 and /admin
```

Without `BLOB_READ_WRITE_TOKEN`, the portal saves to `.data/` and `public/uploads/` (both gitignored). Uploaded photos show up under `npm run dev`, but not under `npm start`.

## Later

- Text alerts for leads (Twilio), wired up in `src/app/api/lead/route.ts`
- Neighborhood pages for SEO, Spanish version, IDX listing search
