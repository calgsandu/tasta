import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Tasta services: websites, automation, AI and ads";

export default async function Image() {
  return ogImage({ title: "Four things. Press one.", kicker: "Services", legend: "T" });
}
