import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Tasta terms of use";

export default async function Image() {
  return ogImage({ title: "Terms of use.", kicker: "The rules for this site, in plain language.", legend: "T" });
}
