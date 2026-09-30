import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Tasta privacy policy";

export default async function Image() {
  return ogImage({ title: "Privacy policy.", kicker: "What we collect, why, and how to exercise your rights.", legend: "T" });
}
