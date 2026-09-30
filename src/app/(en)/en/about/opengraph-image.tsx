import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "About Tasta, formerly Codelix Studio";

export default async function Image() {
  return ogImage({ title: "Where Tasta comes from.", kicker: "Formerly Codelix Studio. Digital studio in Chișinău.", legend: "T" });
}
