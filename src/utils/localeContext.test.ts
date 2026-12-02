import { describe, it, expect, vi } from "vitest";

vi.mock("@utils/posts", () => ({ getPostsByLocale: async () => [] }));
vi.mock("@utils/getTranslationUrl", () => ({ computePostSlug: () => "" }));

const { routesFromPageFiles } = await import("@utils/localeContext");

describe("routesFromPageFiles", () => {
  it("maps locale page files to unlocalized routes", () => {
    const files = [
      "/src/pages/ar/index.astro",
      "/src/pages/ar/about.md",
      "/src/pages/ar/posts/index.astro",
      "/src/pages/ar/posts/[slug].astro",
      "/src/pages/zh/about.md",
    ];
    expect([...routesFromPageFiles(files, "ar")].sort()).toEqual([
      "/",
      "/about",
      "/posts",
    ]);
  });
});
