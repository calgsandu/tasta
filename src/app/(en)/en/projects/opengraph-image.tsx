import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Tasta projects: online stores, an esports platform and an auto parts catalog";

export default async function Image() {
  return ogImage({ title: "Four projects. Under a year.", kicker: "Projects", legend: "T" });
}
