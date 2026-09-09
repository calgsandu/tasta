import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Servicii";

export default async function Image() {
  return ogImage({ title: "Patru lucruri. Apasă una.", kicker: "Servicii", legend: "T" });
}
