import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Termenii și condițiile Tasta";

export default async function Image() {
  return ogImage({ title: "Termeni și condiții.", kicker: "Regulile site-ului, explicate clar.", legend: "T" });
}
