import { describe, it, expect } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
// @ts-expect-error untyped .mjs integration
import { withTrailingSlash, planRedirects } from "./seoLinks.mjs";

const dirs = new Set(["/about", "/tags/ai", "/posts/x"]);
const has = (p: string) => dirs.has(p);

describe("withTrailingSlash", () => {
  it("adds a slash to internal directory links", () => {
    expect(withTrailingSlash("/about", has)).toBe("/about/");
    expect(withTrailingSlash("/tags/ai#top", has)).toBe("/tags/ai/#top");
    expect(withTrailingSlash("https://davidaw.ad/posts/x", has)).toBe(
      "https://davidaw.ad/posts/x/"
    );
  });

  it("leaves files, slashed, external and unknown links alone", () => {
    for (const href of ["/rss.xml", "/about/", "/", "https://x.com/about", "/nope", "#a", "mailto:a@b"])
      expect(withTrailingSlash(href, has)).toBe(href);
  });
});

describe("planRedirects", () => {
  it("maps unprefixed -ar posts and English-only sections", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "seo-"));
    const page = (rel: string) => {
      fs.mkdirSync(path.join(root, rel), { recursive: true });
      fs.writeFileSync(path.join(root, rel, "index.html"), "");
    };
    ["about", "reading", "tags", "tags/ai", "ar", "ar/about", "ar/posts/fermat-ar", "zh"].forEach(page);
    const stubs = planRedirects(root);
    expect(stubs.get("posts/fermat-ar")).toBe("/ar/posts/fermat-ar/");
    expect(stubs.get("ar/reading")).toBe("/reading/");
    expect(stubs.get("zh/tags/ai")).toBe("/tags/ai/");
    expect(stubs.get("zh/about")).toBe("/about/");
    expect(stubs.has("ar/about")).toBe(false);
    fs.rmSync(root, { recursive: true });
  });
});
