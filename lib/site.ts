export const SITE_URL = "https://zaidhassan.com";
export const SITE_NAME = "Zaid Hassan";
export const DEFAULT_TITLE = "Zaid Hassan — Digital Marketing & Performance Marketing";
export const DEFAULT_DESCRIPTION =
  "Personal portfolio of Zaid Hassan, a digital marketing professional focused on performance marketing, customer acquisition, social media management and business growth.";

export const pageTitle = (title: string) => `${title} – ${SITE_NAME}`;

export const CACHE_HEADERS = {
  "Cache-Control":
    "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
};

export const SOCIALS = {
  github: {
    label: "GitHub",
    handle: "zaid-hassan",
    href: "https://github.com/zaid-hassan",
  },
  linkedin: {
    label: "LinkedIn",
    handle: "zaidhassan4",
    href: "https://in.linkedin.com/in/zaidhassan4",
  },
  x: {
    label: "X",
    handle: "thezaidhassan",
    href: "https://x.com/thezaidhassan",
  },
  email: {
    label: "Email",
    handle: "zaidhassan251@gmail.com",
    href: "mailto:zaidhassan251@gmail.com",
  },
  youtube: {
    label: "YouTube",
    handle: "@zaidhassan",
    href: "https://youtube.com/@zaidhassan",
  },
} as const;

export const NAV_LINKS = [
  { title: "Work", href: "/work" },
  { title: "Insights", href: "/insights" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
] as const;

export const CONTACT_INFO = {
  email: "zaidhassan251@gmail.com",
  phone: "+91-9304895966",
  location: "Ranchi, Jharkhand, India",
  linkedin: "https://in.linkedin.com/in/zaidhassan4",
  github: "https://github.com/zaid-hassan",
} as const;

export const PERSONAL_INFO = {
  name: "Zaid Hassan",
  title: "Digital Marketing & Performance Marketing Professional",
  location: "Ranchi, Jharkhand, India",
  tagline:
    "Digital Marketing Professional focused on Performance Marketing, Customer Acquisition, Social Media Management & Business Growth",
  bio: `I'm a digital marketing professional based in Ranchi, specializing in performance marketing, customer acquisition, and social media management. I help businesses grow through data-driven paid media strategies, content systems, and outbound experiments. My approach combines analytical rigor with creative execution — whether it's scaling Meta/Google campaigns, building content engines for lifestyle brands, or validating B2B acquisition channels through cold outreach experiments.`,
  coreCompetencies: [
    "Performance Marketing (Meta Ads, Google Search/Shopping)",
    "Customer Acquisition Strategy",
    "Social Media Management & Content Strategy",
    "Lead Generation & Funnel Optimization",
    "B2B Outbound & Cold Email Experiments",
    "Marketing Analytics & Attribution",
    "CRM Integration & Lead Routing",
    "Community Management & UGC Campaigns",
  ],
} as const;

// YouTube config (hidden for now - keep for future use)
export const YOUTUBE_URL = SOCIALS.youtube.href;
export const YOUTUBE_CHANNEL_ID = "UC_placeholder"; // To be configured
export const YOUTUBE_STATS = {
  subscribers: 0,
  views: 0,
  videos: 0,
} as const;

// Aceternity UI stats (placeholder - keep for reference or remove if not needed)
export const ACETERNITY_UI_MONTHLY = {
  pageViews: 0,
  uniqueVisitors: 0,
} as const;

export const X_STATS = {
  followers: 0,
  monthlyImpressions: 0,
} as const;

export const STATS_UPDATED = "2024-01-01";