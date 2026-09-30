import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Politica de confidențialitate Tasta";

export default async function Image() {
  return ogImage({ title: "Confidențialitate.", kicker: "Ce date colectăm, de ce și cum îți exerciți drepturile.", legend: "T" });
}
