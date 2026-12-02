export type Site = {
  website: string;
  author: string;
  desc: string;
  title: string;
  ogImage: string;
  lightAndDarkMode: boolean;
  postPerPage: number;
  showArchives: boolean;
  showBackButton: boolean;
  editPost: {
    enabled: boolean;
    text: string;
    url: string;
  };
  lang?: string;
  dir?: "ltr" | "rtl" | "auto";
  timezone?: string;
  /** Google Tag Manager web container id (GTM-XXXXXXX); omit to load no analytics. */
  gtmId?: string;
  /** GA4 measurement id the GTM Google tag loads; usage.ts events are sent to it. */
  gaMeasurementId?: string;
};

export type SocialObjects = {
  name: SocialMedia;
  href: string;
  active: boolean;
  linkTitle: string;
}[];

export type SocialIcons = {
  [social in SocialMedia]: string;
};

export type SocialMedia =
  | "Github"
  | "Gitlab"
  | "Facebook"
  | "Farcaster"
  | "Instagram"
  | "GPGKey"
  | "LinkedIn"
  | "Mail"
  | "Twitter"
  | "Twitch"
  | "YouTube"
  | "WhatsApp"
  | "Snapchat"
  | "Pinterest"
  | "TikTok"
  | "CodePen"
  | "Discord"
  | "GitLab"
  | "Reddit"
  | "Skype"
  | "Steam"
  | "Telegram"
  | "Mastodon";
