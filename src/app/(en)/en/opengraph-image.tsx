import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Tasta, digital studio in Chișinău: custom Next.js websites, online stores and automation";

export default async function Image() {
  return ogImage({ title: "Websites, online stores and automation.", kicker: "Digital studio from Chișinău · €200 – €1,500", legend: "T" });
}
