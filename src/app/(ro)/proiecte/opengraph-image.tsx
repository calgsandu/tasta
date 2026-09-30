import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Proiecte Tasta: magazine online, o platformă de esports și un catalog de piese auto";

export default async function Image() {
  return ogImage({ title: "Patru proiecte. Sub un an.", kicker: "Proiecte", legend: "T" });
}
