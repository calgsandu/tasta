import { markImage } from "@/lib/og";

export const dynamic = "force-static";

/** The organization's logo in JSON-LD and the manifest's raster icon. */
export function GET() {
  return markImage(512);
}
