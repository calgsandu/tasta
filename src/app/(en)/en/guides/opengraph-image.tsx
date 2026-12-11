import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Tasta engineering guides: Next.js, maib payments, B2B stock sync and Postgres CRMs";

export default async function Image() {
  return ogImage({ title: "Guides from production.", kicker: "Next.js · maib · B2B · CRM", legend: "G" });
}
