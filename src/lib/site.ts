export const SITE = {
  name: "Tasta",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://tasta.dev",
  domain: "tasta.dev",
  email: "hello@tasta.dev",
  description:
    "Studio digital din Chișinău. Site-uri, automatizări, AI și reclame. Construim și lansăm.",
  descriptionEn:
    "Digital studio from Chișinău. Websites, automation, AI and ads. We build and we ship.",
  founder: "Sandu Călugăreanu",
  foundingDate: "2026",
  locality: "Chișinău",
  /** ISO 3166-1 alpha-2. */
  country: "MD",
  /**
   * Profiles that prove Tasta is the same entity everywhere it appears (Google Business Profile,
   * LinkedIn, Instagram, Facebook, Clutch...). Every URL added here goes into the Organization's
   * sameAs. Only real, live profiles: an empty list is better than a dead link.
   */
  sameAs: [] as string[],
  founderSameAs: [] as string[],
} as const;
