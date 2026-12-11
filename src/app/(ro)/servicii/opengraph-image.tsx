import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Serviciile Tasta: site-uri, magazine online și automatizări (200 € – 1.500 €)";

export default async function Image() {
  return ogImage({ title: "Două lucruri. Apasă una.", kicker: "Servicii · 200 € – 1.500 €", legend: "T" });
}
