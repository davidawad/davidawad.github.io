/**
 * excerpt.ts
 *
 * Head-only fallback for <meta name="description"> when a post's frontmatter
 * description is empty. Takes the post's own opening prose (no new copy),
 * strips Markdown, and cuts it to fit a search snippet. Never rendered in the
 * page body: the visible post cards still show the frontmatter description.
 */

const MAX = 155;

/** Markdown/HTML paragraph to plain text. */
export function plainText(md: string): string {
  return md
    .replace(/<\/?(span|a|b|i|em|strong|sup|sub|code|mark|u)\b[^>]*>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\$\$?([^$]+)\$\$?/g, (_, m: string) =>
      m.replace(/[{}\\]/g, "").trim()
    )
    .replace(/(\*\*|__|\*|_|`)/g, "")
    .replace(/^\s*>\s?/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Cut to at most `max` characters on a word boundary when there is one. */
export function clip(text: string, max = MAX): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  const base = space > max * 0.6 ? cut.slice(0, space) : cut;
  return `${base.replace(/[\s,;:.\-—–]+$/, "")}…`;
}

const isProse = (p: string) =>
  p.length > 0 &&
  !/^(#|```|~~~|-{3,}|\*{3,}|_{3,}|[-*+] |\d+\. |\||<!--|!\[|\$\$)/.test(p);

/**
 * The first prose paragraph of a Markdown body (blockquotes only when no
 * plain paragraph exists), as plain text clipped for a meta description.
 */
export function excerpt(body: string | undefined, max = MAX): string {
  if (!body) return "";
  const paras = body
    .replace(/```[\s\S]*?```/g, "")
    .split(/\n\s*\n/)
    .map(p => p.trim())
    .filter(isProse);
  const plain = paras.filter(p => !p.startsWith(">"));
  const pick = [...plain, ...paras]
    .map(plainText)
    .find(t => t.length >= 40);
  return pick ? clip(pick, max) : "";
}
