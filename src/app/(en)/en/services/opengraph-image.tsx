import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Tasta services: websites, online stores and automation (€200–€1,500)";

export default async function Image() {
  return ogImage({ title: "Two things. Press one.", kicker: "Services · €200 – €1,500", legend: "T" });
}
