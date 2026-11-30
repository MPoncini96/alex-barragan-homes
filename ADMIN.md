# Admin portal (Sveltia CMS on GitHub Pages)

The site is static, so there is no server login. The portal at **/admin/** is Sveltia CMS:
people sign in with their own GitHub account, and every save is a commit to `main`, which
re-runs the Pages workflow (live in ~1–2 minutes). Git history = full undo.

| File | Who edits it | How |
|---|---|---|
| `content/site.json` | Alex (and Matthew) | /admin/ — design, colors, bio/contact, photos, listings, areas, reviews |
| `content/compliance.json` | Matthew only | edit in code — DRE numbers, brokerage, team stats, disclaimers (not shown in the CMS) |
| `public/uploads/` | CMS | photos uploaded through /admin/ |

## One-time setup (Matthew)

1. **Push these changes** to `main` and wait for the Pages deploy.
2. **Try it right away with a token:** open https://alexbarraganhomes.com/admin/ → *Sign In with Token* →
   follow the link (fine-grained token, only this repo, Contents: read/write). No OAuth needed for this.
3. **Set up "Login with GitHub" for Alex** (free):
   1. Deploy https://github.com/sveltia/sveltia-cms-auth to Cloudflare Workers (Deploy button in its README).
      You get `https://sveltia-cms-auth.<subdomain>.workers.dev`.
   2. GitHub → Settings → Developer settings → **New OAuth App**. Callback URL = the worker URL + `/callback`.
      Generate a client secret.
   3. In the worker's Settings → Variables: `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` (Encrypt),
      `ALLOWED_DOMAINS` = `alexbarraganhomes.com`.
   4. Uncomment `base_url` in `public/admin/config.yml` and set it to the worker URL. Push.

## Giving Alex access (no password to hand over)

1. Alex creates a free GitHub account with his own email and turns on 2FA (GitHub Mobile or an authenticator app).
2. Repo → Settings → Collaborators → **Add people** → his username (Write role). He accepts the email invite.
3. On a quick call, have him go to /admin/ → *Login with GitHub* → authorize. Done; he stays signed in on that browser.

To remove access: delete him as a collaborator (and revoke the OAuth app under his GitHub settings if needed).

## Notes

- A collaborator technically has write access to the whole repo; the CMS only shows him `content/site.json`.
  To require your approval before anything goes live, turn on `publish_mode: editorial_workflow` in config.yml
  and protect `main` — his saves become pull requests you merge.
- Clearing a photo in the CMS shows the design's placeholder again; clearing a color uses the design default.
- The old Vercel-based portal (`_admin`, password env vars, Vercel Blob) was removed. `@vercel/blob` is still
  in package.json only to keep package-lock in sync for `npm ci`; remove it with `npm uninstall @vercel/blob` when online.

## Open houses near Manteca

`src/components/OpenHouses.tsx` shows one card per city, linking to Intero's own open-house search
(`intero.com/realestate/search/city/<City>/CA/open-houses`). Alex can add/remove cities, change the
heading/intro, or hide the section in /admin/ → *Open houses near Manteca*.

We link out instead of copying listings onto the site: displaying MLS listings on Alex's own site
requires an IDX feed with the MLS's attribution/refresh rules. If Intero or the MLS gives Alex an IDX
widget, swap it into this component (it's a script/iframe embed, which works on GitHub Pages).
