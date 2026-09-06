import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Projects";

export default async function Image() {
  return ogImage({ title: "Four projects. Under a year.", kicker: "Projects", legend: "T" });
}
