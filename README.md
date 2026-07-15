# LiveRail — Live Sports Guide (PWA)

A channel-guide style web app for browsing live sports on YouTube — football,
basketball, cricket, tennis, combat sports, motorsport, esports, and a free-text
search for anything else. Installable as an app on desktop, Android, and iOS.

## How it works

There's no backend, database, or API key. Each category is a YouTube **search
query** loaded into YouTube's official embedded player using its
`listType=search&list=<query>` parameters. That means:

- Content always reflects whatever is actually live right now — nothing is a
  hardcoded/stale video link.
- All video is served and played by YouTube's own player (`youtube.com/embed`).
  This app never hosts, mirrors, proxies, or stores video — it's a guide/launcher.
- No API key or quota to manage, so it costs nothing to run at any scale.

## Run it locally

Any static file server works:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

> Note: service workers (and therefore "Install app") only activate over
> **HTTPS** or `localhost`. That's expected browser behavior, not a bug.

## Deploy (pick one — all free tiers work)

**Vercel / Netlify / Cloudflare Pages** (recommended — zero config):
1. Push this folder to a GitHub repo.
2. Import the repo in Vercel/Netlify/Cloudflare Pages.
3. Build command: none. Output directory: `/` (root).
4. Deploy. You'll get an HTTPS URL immediately — required for installability.

**GitHub Pages:**
1. Push to a repo, enable Pages on the `main` branch root.
2. Done — served over HTTPS automatically.

## Installing as an app

- **Android / Desktop Chrome/Edge:** visit the site → tap the **+ INSTALL APP**
  button in the top bar (or the browser's install icon in the address bar).
- **iOS Safari:** Share button → "Add to Home Screen" (Apple doesn't expose
  `beforeinstallprompt`, so this is the only install path on iOS).

## Extending this into a product

If you want to take this further, in priority order for user value and effort:

1. **YouTube Data API v3 integration** — swap the blind `listType=search` embed
   for real search results (thumbnails, titles, live viewer counts) rendered as
   a grid before the user picks a stream. Requires a free Google Cloud API key
   and respecting the ~10k unit/day free quota (a search costs 100 units).
2. **Favorites / "my channels"** — localStorage-backed list of saved
   categories or search terms, surfaced at the top of the rail.
3. **Push notifications** — "notify me when [team] goes live" using the Web
   Push API + a lightweight cron job polling the YouTube API.
4. **Monetization** — this product's honest path is ad-supported (Google
   AdSense on the guide UI, never on the embedded player) or a small one-time
   "Pro" unlock (custom channel lists, no ticker/ads) via Stripe — a
   subscription is hard to justify for a UI layer over free YouTube content.
5. **Multi-platform sources** — extend the same "channel" abstraction to pull
   in Twitch or official league streams alongside YouTube.

## Legal note

This app links to and embeds publicly available YouTube content through
YouTube's own official player. It does not download, re-host, or redistribute
video. If you extend it with the Data API or scraping of any kind, review
YouTube's Terms of Service and API Terms before shipping.
