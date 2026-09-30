import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Tasta, studio digital din Chișinău: site-uri, automatizări, AI și reclame";

export default async function Image() {
  return ogImage({ title: "Site-uri, automatizări, AI și reclame.", kicker: "Studio digital din Chișinău", legend: "T" });
}
