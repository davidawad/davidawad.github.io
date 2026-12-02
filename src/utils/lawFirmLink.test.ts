import { describe, it, expect } from "vitest";
import { lawFirmUrl, lawFirmHref } from "./lawFirmLink";

describe("lawFirmUrl", () => {
  it("tags the law firm link with this site's UTM parameters", () => {
    const u = new URL(lawFirmUrl("home-cta"));
    expect(u.origin).toBe("https://awad.esq");
    expect(Object.fromEntries(u.searchParams)).toEqual({
      utm_source: "davidaw.ad",
      utm_medium: "referral",
      utm_campaign: "personal-site",
      utm_content: "home-cta",
    });
  });

  it("escapes ampersands for set:html", () => {
    expect(lawFirmHref("lawyering-close")).not.toMatch(/&(?!amp;)/);
  });
});
