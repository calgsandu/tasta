import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Contact Tasta: leave your email";

export default async function Image() {
  return ogImage({ title: "Leave your email.", kicker: "Contact", legend: "T" });
}
