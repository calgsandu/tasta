import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Tasta, digital studio in Chișinău: websites, automation, AI and ads";

export default async function Image() {
  return ogImage({ title: "Websites, automation, AI and ads.", kicker: "Digital studio from Chișinău", legend: "T" });
}
