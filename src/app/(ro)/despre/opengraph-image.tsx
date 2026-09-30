import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Despre Tasta, fost Codelix Studio";

export default async function Image() {
  return ogImage({ title: "De unde vine Tasta.", kicker: "Fost Codelix Studio. Studio digital din Chișinău.", legend: "T" });
}
