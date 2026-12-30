export const BRAND_NAME = "criptichood";

export const SITE_URL = "https://criptichood.com";

export const LEGACY_LOCALES = ["en", "ha", "fr", "zh", "es", "ar"] as const;

export const OG_IMAGE = {
  url: `${SITE_URL}/og-card.png`,
  width: 1200,
  height: 630,
  alt: "criptichood: Build AI tools that do the work.",
};

export const SEO_KEYWORDS = [
  "criptichood",
  "Criptic Hood",
  "Emmanuel Galadima",
  "software engineer",
  "applied AI",
  "AI tools",
  "Next.js developer",
  "AI engineer",
  "product engineer",
  "GrowencyAI",
  "iBuild3",
];

export const siteUrl = (path = "") => `${SITE_URL}${path}`;
