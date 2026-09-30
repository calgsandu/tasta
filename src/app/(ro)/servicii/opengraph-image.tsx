import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Serviciile Tasta: site-uri, automatizări, AI și reclame";

export default async function Image() {
  return ogImage({ title: "Patru lucruri. Apasă una.", kicker: "Servicii", legend: "T" });
}
