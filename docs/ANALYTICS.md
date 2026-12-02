# Analytics: Google Tag Manager and GA4

Moved from a hard-coded gtag.js snippet (`astro-google-analytics`) to Google
Tag Manager on 2026-12-02. The site only loads GTM; every tag lives in the
container, so measurement changes need no deploy.

| Item | Value |
| --- | --- |
| GTM container | `davidaw.ad`, GTM-TWK55WQG (id 289900212), account Awad LLC (6259441031) |
| GA4 property | "davidawad.com - GA4" (267413742), GA account a96589312 |
| Web stream | "davidaw.ad production" (2403007110), measurement ID G-B29WM3F6QJ |
| Search Console | davidaw.ad domain property, linked to the stream |
| Data retention | 14 months (event and user data) |

- `SITE.gtmId` in `src/config.ts`. `src/components/GoogleTagManager.astro`
  renders the loader in `<head>` and the `<noscript>` iframe at the top of
  `<body>` in `src/layouts/Layout.astro`. It renders nothing in `astro dev`.
- Container contents (version 2):
  - Google tag G-B29WM3F6QJ on Initialization - All Pages.
  - `contact_email_click` (GA4 event) on `mailto:` link clicks, with
    `page_path` only. It sends no link URL or text: they hold an email
    address, which GA4 terms forbid.
- GA4 enhanced measurement: page views (including history changes, which
  the Astro ClientRouter needs), scrolls, outbound clicks, site search, video
  and file downloads.
- `src/scripts/usage.ts` sends the reader events (`read_progress`,
  `read_time`, `read_complete`, `link_click`, `tag_click`, `theme_change`,
  `text_copy`, `search`, `web_vital`, `error_page`) as `gtag("event", ...)`
  commands on `window.dataLayer` with `send_to: SITE.gaMeasurementId`. The
  `send_to` is required: a Google tag loaded by GTM does not join gtag's
  default group, so an event without it is dropped (verified 2026-12-02).
  The old hard-coded snippet also sent two `page_view`s per ClientRouter
  navigation; the GTM setup sends one.
- The same build is served at davidaw.ad (GitHub Pages, `bin/deploy`),
  davidawad.com and davidawad.gitlab.io (GitLab Pages, `.gitlab-ci.yml`). All
  three report to the same stream; canonical URLs point at davidaw.ad.
- Verify: `curl -s https://davidaw.ad | grep -oE 'GTM-[A-Z0-9]+|gtag/js'`
  (expect only GTM-TWK55WQG), then GTM Preview and GA4 Realtime.
