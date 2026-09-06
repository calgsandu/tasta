import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteDocument } from "@/components/chrome/SiteDocument";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { metadataBase: new URL(SITE.url) };

export default function RomanianRootLayout({ children }: { children: ReactNode }) {
  return <SiteDocument lang="ro">{children}</SiteDocument>;
}
