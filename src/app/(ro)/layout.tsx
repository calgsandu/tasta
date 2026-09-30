import type { ReactNode } from "react";
import { SiteDocument } from "@/components/chrome/SiteDocument";
import { rootMetadata, rootViewport } from "@/lib/metadata";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function RomanianRootLayout({ children }: { children: ReactNode }) {
  return <SiteDocument lang="ro">{children}</SiteDocument>;
}
