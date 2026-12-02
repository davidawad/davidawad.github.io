/**
 * src/utils/lawFirmLink.ts
 *
 * Links from davidaw.ad to the law firm site carry UTM parameters so the law
 * firm's GA4 attributes the session to davidaw.ad even when a browser or
 * privacy extension drops the Referer header. Keep rel="noopener" only on
 * these links: rel="noreferrer" would strip the referrer. See
 * docs/ANALYTICS.md ("Law firm referral tracking").
 */

export const LAW_FIRM_ORIGIN = "https://awad.esq";

/** Hosts GTM's law_firm_click trigger matches (keep in sync with the container). */
export const LAW_FIRM_HOSTS = ["awad.esq", "awad.lawyer", "consult.awad.esq"] as const;

export type LawFirmPlacement = "home-cta" | "lawyering-close";

/** Law firm URL tagged with this site's UTM parameters; `placement` becomes utm_content. */
export const lawFirmUrl = (placement: LawFirmPlacement, path = "/"): string => {
  const url = new URL(path, LAW_FIRM_ORIGIN);
  url.searchParams.set("utm_source", "davidaw.ad");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "personal-site");
  url.searchParams.set("utm_content", placement);
  return url.toString();
};

/** lawFirmUrl escaped for an href inside a set:html string. */
export const lawFirmHref = (placement: LawFirmPlacement, path = "/"): string =>
  lawFirmUrl(placement, path).replaceAll("&", "&amp;");
