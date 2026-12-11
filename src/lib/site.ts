export const SITE = {
  name: "Tasta",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://tasta.dev",
  domain: "tasta.dev",
  email: "hello@tasta.dev",
  description:
    "Studio digital din Chișinău. Site-uri, magazine online și automatizări în Next.js. Construim și lansăm.",
  descriptionEn:
    "Digital studio from Chișinău. Custom Next.js websites, online stores and business automation. We build and we ship.",
  priceRange: "€200 - €1500",
  founder: "Sandu Călugăreanu",
  founderGithub: "https://github.com/calgsandu",
  founderLinkedin: "https://www.linkedin.com/in/calugareanu-sandu-a90214379/",
  foundingDate: "2026",
  locality: "Chișinău",
  /** ISO 3166-1 alpha-2. */
  country: "MD",
  /**
   * Profiles that prove Tasta is the same entity everywhere it appears (Google Business Profile,
   * LinkedIn company page, Clutch...). Only real, live profiles go here.
   */
  sameAs: [] as string[],
  founderSameAs: [
    "https://github.com/calgsandu",
    "https://www.linkedin.com/in/calugareanu-sandu-a90214379/",
  ] as string[],
} as const;
