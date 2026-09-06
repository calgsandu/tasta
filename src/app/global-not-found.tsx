import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bricolage_Grotesque, Inter_Tight } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin", "latin-ext"], axes: ["opsz", "wdth"] });
const inter = Inter_Tight({ variable: "--font-inter", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Tasta asta nu există — Tasta",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="ro" className={`${bricolage.variable} ${inter.variable}`}>
      <body>
        <main className="page-pad grid min-h-[100dvh] items-center gap-10 py-24 md:grid-cols-2">
          <div>
            <p className="t-display text-[clamp(5rem,18vw,14rem)]" style={{ color: "var(--caret)" }}>404</p>
            <h1 className="t-display mt-2 text-[clamp(2rem,5vw,4rem)]">Tasta asta nu există.</h1>
            <p className="t-lead mt-3">Restul tastaturii, da.</p>
            <Link href="/" className="btn-key mt-10">Înapoi acasă</Link>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl">
            <Image src="/img/not-found.jpg" alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" priority />
          </div>
        </main>
      </body>
    </html>
  );
}
