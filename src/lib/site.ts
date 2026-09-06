export const SITE = {
  name: "Tasta",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://tasta.dev",
  domain: "tasta.dev",
  email: "hello@tasta.dev",
  description:
    "Studio digital din Chișinău. Site-uri, automatizări, AI și reclame. O tastă. Atât.",
} as const;
