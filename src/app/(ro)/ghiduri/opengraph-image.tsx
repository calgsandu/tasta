import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Ghiduri tehnice Tasta: e-commerce, plăți maib, Next.js și automatizări stoc";

export default async function Image() {
  return ogImage({ title: "Ghiduri din producție.", kicker: "Next.js · maib · B2B · CRM", legend: "G" });
}
