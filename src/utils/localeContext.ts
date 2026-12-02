import { SUPPORTED_LOCALES, DEFAULT_LOCALE } from "@/i18n/config";
import { getPostsByLocale } from "@utils/posts";
import { computePostSlug } from "@utils/getTranslationUrl";
import type { LocalizedRoutes } from "@utils/computeLocaleUrls";

// Every hand-written page file under a locale folder. Dynamic routes
// ([slug]) and endpoints (llms.txt.ts) are not pages a translation can map to.
const localePageFiles = Object.keys(
  import.meta.glob("/src/pages/*/**/*.{astro,md,mdx}")
);

/** "/src/pages/ar/posts/index.astro" -> "/posts"; "/src/pages/ar/index.astro" -> "/" */
export function routesFromPageFiles(
  files: string[],
  locale: string
): Set<string> {
  const prefix = `/src/pages/${locale}/`;
  return new Set(
    files
      .filter(f => f.startsWith(prefix) && !f.includes("["))
      .map(f => f.slice(prefix.length).replace(/\.(astro|mdx?)$/, ""))
      .map(f => f.replace(/(^|\/)index$/, ""))
      .map(f => `/${f}`.replace(/\/+$/, "") || "/")
  );
}

/** Non-post routes per non-default locale (English has every route). */
export const localizedRoutes: LocalizedRoutes = Object.fromEntries(
  SUPPORTED_LOCALES.filter(l => l !== DEFAULT_LOCALE).map(l => [
    l,
    routesFromPageFiles(localePageFiles, l),
  ])
);

let postSlugsCache: Promise<Record<string, Set<string>>> | undefined;

/** Published post slugs per locale (drafts are never built, so never linked). */
export function getPostSlugsByLocale(): Promise<Record<string, Set<string>>> {
  postSlugsCache ??= Promise.all(
    SUPPORTED_LOCALES.map(async locale => {
      const posts = await getPostsByLocale(locale, { draft: false });
      return [locale, new Set(posts.map(p => computePostSlug(p)))] as const;
    })
  ).then(Object.fromEntries);
  return postSlugsCache;
}
