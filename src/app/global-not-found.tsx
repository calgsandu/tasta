import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter_Tight } from "next/font/google";
import { NotFound } from "@/components/chrome/NotFound";
import { SITE } from "@/lib/site";
import { STRINGS } from "@/lib/strings";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin", "latin-ext"], axes: ["opsz", "wdth"] });
const inter = Inter_Tight({ variable: "--font-inter", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: STRINGS.ro["notFound.title"],
  robots: { index: false, follow: true },
};

/** Unmatched URLs. Bypasses both root layouts, so it ships its own document. */
export default function GlobalNotFound() {
  return (
    <html lang="ro" className={`${bricolage.variable} ${inter.variable}`}>
      <body>
        <main>
          <NotFound lang="ro" />
        </main>
      </body>
    </html>
  );
}
