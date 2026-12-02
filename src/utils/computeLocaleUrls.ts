import { getRelativeLocalePath } from "@/i18n/utils";

/**
 * Non-post routes that exist per locale, as unlocalized paths without a
 * trailing slash ("/", "/about", "/posts"). A locale missing from the map
 * (English, which has every route) is treated as having every route.
 */
export type LocalizedRoutes = Record<string, Set<string>>;

const trimSlash = (path: string): string =>
  path === "/" ? "/" : path.replace(/\/+$/, "");

/**
 * For each locale, the URL of the page that is the same content in that
 * locale, or null when that locale has no such page. Used for hreflang
 * alternates, which must only point at pages that exist.
 *
 * Slug conventions:
 *   - AR posts append "-ar" to the base slug
 *   - EN and ZH posts use the same base slug (no suffix)
 */
export function computeLocaleAlternates(
  unLocalizedPathname: string,
  currentLocale: string,
  postSlugsByLocale: Record<string, Set<string>>,
  locales: string[],
  localizedRoutes: LocalizedRoutes = {}
): Record<string, string | null> {
  const postMatch = unLocalizedPathname.match(/^\/posts\/([^/]+)\/?$/);
  const result: Record<string, string | null> = {};

  if (postMatch && !/^\d+$/.test(postMatch[1])) {
    const currentSlug = postMatch[1];
    // AR slugs carry a "-ar" suffix; strip it to get the shared base slug
    const baseSlug =
      currentLocale === "ar" ? currentSlug.replace(/-ar$/, "") : currentSlug;

    for (const locale of locales) {
      const targetSlug = locale === "ar" ? `${baseSlug}-ar` : baseSlug;
      result[locale] = postSlugsByLocale[locale]?.has(targetSlug)
        ? getRelativeLocalePath(locale, `/posts/${targetSlug}`)
        : null;
    }
    return result;
  }

  // Non-post page: the same path in another locale, when that route exists.
  // Pagination pages (/posts/2) are not translations of each other.
  const path = trimSlash(unLocalizedPathname);
  for (const locale of locales) {
    const routes = localizedRoutes[locale];
    const exists = postMatch
      ? locale === currentLocale
      : !routes || routes.has(path);
    result[locale] = exists ? getRelativeLocalePath(locale, unLocalizedPathname) : null;
  }
  return result;
}

/**
 * Given the unlocalized pathname (e.g. /posts/my-slug), the current locale,
 * a map of which post slugs exist per locale, and the full list of supported
 * locales, return the target URL for each locale: the translated page when it
 * exists, otherwise that locale's posts index (for posts) or home page.
 */
export function computeLocaleUrls(
  unLocalizedPathname: string,
  currentLocale: string,
  postSlugsByLocale: Record<string, Set<string>>,
  locales: string[],
  localizedRoutes: LocalizedRoutes = {}
): Record<string, string> {
  const exact = computeLocaleAlternates(
    unLocalizedPathname,
    currentLocale,
    postSlugsByLocale,
    locales,
    localizedRoutes
  );
  const isPost = /^\/posts\/[^/]+\/?$/.test(unLocalizedPathname);
  const result: Record<string, string> = {};
  for (const locale of locales) {
    result[locale] =
      exact[locale] ??
      getRelativeLocalePath(locale, isPost ? "/posts" : "/");
  }
  return result;
}
