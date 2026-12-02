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
- Container contents (version 3, "law_firm_click", published 2026-12-02):
  - Google tag G-B29WM3F6QJ on Initialization - All Pages.
  - `contact_email_click` (GA4 event) on `mailto:` link clicks, with
    `page_path` only. It sends no link URL or text: they hold an email
    address, which GA4 terms forbid.
  - `law_firm_click` (GA4 event) on clicks whose host (variable
    `URL - Click host`, www stripped) matches
    `^(consult\.)?awad\.(esq|lawyer)$`, with `link_url` ({{Click URL}}),
    `placement` (variable `URL - Click utm_content`, the link's
    `utm_content`; unset on an untagged link) and `page_path`.
  - Verified live 2026-12-02 (Playwright on a pod, clicking the home Legal
    card): the hit carries `en=law_firm_click`, `ep.placement=home-cta`,
    `ep.link_url=<UTM'd URL>`, and the new tab's `document.referrer` is
    `https://davidaw.ad/`. `ep.page_path` is NOT in the hit: gtag consumes
    `page_path` as its page field instead of sending it as an event
    parameter (same for `contact_email_click`). Read the clicking page from
    GA4's built-in Page path dimension; the "Click page path" custom
    dimension stays empty.
- GA4 enhanced measurement: all seven on (page views including history
  changes, which the Astro ClientRouter needs; scrolls; outbound clicks;
  site search; form interactions, turned on 2026-12-02; video; file
  downloads).
- Key events: `read_complete` (2026-12-02). `contact_email_click` and
  `law_firm_click` are starred once they show under Admin > Events > Recent
  events (GA4 lists an event only after it arrives).
- Custom dimensions (event scope): the usage.ts params (`content_type`,
  `in_code`, `chars_bucket`, `link_path`, `link_type`, `nav_area`,
  `word_bucket`, `post_tags`, `post_year`, `percent`, `seconds`,
  `site_locale`, `tag`, `theme`, `metric_name`, `rating`) plus `placement`
  ("Law firm link placement") and `page_path` ("Click page path"), added
  2026-12-02. `link_url` is GA4's built-in Link URL dimension.
- Google signals and granular location/device data: ON (David's decision
  2026-12-02, most data), disclosed on `/privacy`.
- BigQuery export: not linked. See the open bead; it needs David to pick or
  create a Google Cloud project.
- `src/scripts/usage.ts` sends the reader events (`read_progress`,
  `read_time`, `read_complete`, `link_click`, `tag_click`, `theme_change`,
  `text_copy`, `search`, `web_vital`, `error_page`) as `gtag("event", ...)`
  commands on `window.dataLayer` with `send_to: SITE.gaMeasurementId`. The
  `send_to` is required: a Google tag loaded by GTM does not join gtag's
  default group, so an event without it is dropped (verified 2026-12-02).
  The old hard-coded snippet also sent two `page_view`s per ClientRouter
  navigation; the GTM setup sends one.
- davidaw.ad is GitHub Pages (`bin/deploy`). davidawad.com and
  davidawad.gitlab.io are the GitLab project's Pages domains; since
  2026-12-02 the project's Pages primary domain is `http://davidaw.ad`, so
  both answer 308 to the same path on davidaw.ad (Cloudflare then upgrades
  to https). GitLab only accepted the `http://` form, the one its domain
  list holds.
- Verify: `curl -s https://davidaw.ad | grep -oE 'GTM-[A-Z0-9]+|gtag/js'`
  (expect only GTM-TWK55WQG), then GTM Preview and GA4 Realtime.

## Law firm referral tracking

Goal: see how much traffic davidaw.ad sends to the law firm site (awad.esq,
also awad.lawyer and consult.awad.esq). Two sides:

- Law firm property (GA4 515664874, owned by the awad.lawyer work): sessions
  arrive as source `davidaw.ad`, medium `referral`, campaign `personal-site`,
  content = placement. Read it there under Acquisition > Traffic
  acquisition (session source / medium, session manual ad content).
- This property: `law_firm_click` counts the clicks, by `placement` and
  `page_path`, even when the law firm side never loads.

Every link to those hosts goes through `src/utils/lawFirmLink.ts`
(`lawFirmUrl(placement)` in Astro attributes, `lawFirmHref(placement)` inside
`set:html` strings), which appends `utm_source=davidaw.ad`,
`utm_medium=referral`, `utm_campaign=personal-site`,
`utm_content=<placement>`. The links use `rel="noopener"` only: never add
`noreferrer`, which strips the Referer. The site's Referrer-Policy is
Cloudflare/GitHub's `strict-origin-when-cross-origin`, so the law firm also
sees `https://davidaw.ad/` as referrer.

| Placement (`utm_content`) | Where |
| --- | --- |
| `home-cta` | Legal card in `LandingCtas.astro` (/, /ar/, /zh/) |
| `lawyering-close` | Closing line of `/lawyering` (all three locales, `src/data/lawyering.ts`) |

Add a placement: extend `LawFirmPlacement` and call the helper; GTM needs no
change.

## Privacy page

`src/pages/privacy.md` (`/privacy/`), linked from the footer on every page.
It discloses GTM, GA4 and what usage.ts sends, Google signals, IP-derived
location, the `_ga` cookies, 14-month retention, the UTM'd law firm links
and the opt-outs (Google Analytics opt-out add-on, ad settings). Update it
whenever the container or usage.ts starts collecting something new.

## Lighthouse (after GTM, 2026-12-02)

Lighthouse 12, mobile, performance only, headless Chromium on a pod, three
runs each against the live site. No pre-GTM numbers were ever recorded, so
there is no before column.

| Page | Perf (3 runs) | FCP ms | LCP ms | TBT ms | CLS |
| --- | --- | --- | --- | --- | --- |
| `/` | 94, 93, 95 | 1689-1755 | 1989-2012 | 217-261 | 0.005 |
| `/posts/12-22-ark-capacitor/` | 94, 83, 96 | 1738-2736 | 2059-3112 | 165-310 | 0.000-0.002 |
