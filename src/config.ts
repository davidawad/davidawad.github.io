import type { Site, SocialObjects } from "./types";

export const SITE: Site = {
  website: "https://davidaw.ad",
  author: "David Awad",
  desc: "David Awad's personal blog site.",
  title: "David Awad",
  ogImage: "davidawad-banner.jpg",
  lightAndDarkMode: true,
  postPerPage: 3,
  showArchives: false,
  showBackButton: true,
  editPost: {
    enabled: false,
    text: "Suggest Changes",
    url: "https://github.com/davidawad/davidawad.github.io/edit/main/",
  },
  lang: "en",
  dir: "ltr",
  timezone: "America/New_York",
  // GTM container "davidaw.ad" (account Awad LLC); loads GA4 G-B29WM3F6QJ.
  gtmId: "GTM-TWK55WQG",
  gaMeasurementId: "G-B29WM3F6QJ",
};

export const LOCALE = ["en-EN", "ar-EG"];

export const LOGO_IMAGE = {
  enable: false,
  svg: true,
  width: 216,
  height: 46,
};

export const SOCIALS: SocialObjects = [
  {
    name: "Twitter",
    href: "https://twitter.com/realdavidawad/",
    linkTitle: `${SITE.title} on Twitter`,
    active: true,
  },
  {
    name: "Farcaster",
    href: "https://warpcast.com/davidawad",
    linkTitle: `${SITE.title} on Farcaster`,
    active: true,
  },
  {
    name: "Gitlab",
    href: "https://gitlab.com/davidawad/",
    linkTitle: `${SITE.title} on Gitlab`,
    active: true,
  },
  {
    name: "Github",
    href: "https://github.com/davidawad/",
    linkTitle: `${SITE.title} on Github`,
    active: false,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/realdavidawad/",
    linkTitle: `${SITE.title} on Instagram`,
    active: false,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/davidaawad/",
    linkTitle: `${SITE.title} on LinkedIn`,
    active: true,
  },
  {
    name: "GPGKey",
    href: "/davidawad.asc",
    linkTitle:
      "You can send me encrypted email using my GPG public key. 3CA3 136C BC47 2001 2165 E3CF 810F 8986 DCEF 23B7",
    active: true,
  },
];
