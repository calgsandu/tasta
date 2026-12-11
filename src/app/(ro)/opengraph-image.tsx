import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Tasta, studio digital din Chișinău: site-uri, magazine online și automatizări";

export default async function Image() {
  return ogImage({ title: "Site-uri, magazine online și automatizări.", kicker: "Studio digital din Chișinău · 200 € – 1.500 €", legend: "T" });
}
