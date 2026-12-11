import Script from "next/script";
import { Bricolage_Grotesque, Inter_Tight, Patrick_Hand } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/chrome/Footer";
import { Header } from "@/components/chrome/Header";
import { Cursor } from "@/components/experience/Cursor";
import { PageCurtain } from "@/components/experience/PageCurtain";
import { Preloader } from "@/components/experience/Preloader";
import { Shortcuts } from "@/components/experience/Shortcuts";
import { SmoothScroll } from "@/components/experience/SmoothScroll";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import type { Lang } from "@/lib/strings";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteJsonLd } from "@/lib/structured-data";
import "@/app/globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

const inter = Inter_Tight({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// One pencil hand, used only for the note that points at the key.
const patrick = Patrick_Hand({
  variable: "--font-patrick",
  weight: "400",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  preload: false,
});

const UMAMI_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const UMAMI_SRC = process.env.NEXT_PUBLIC_UMAMI_SRC ?? "https://cloud.umami.is/script.js";

export function SiteDocument({ children, lang }: { children: ReactNode; lang: Lang }) {
  return (
    <html lang={lang} className={`${bricolage.variable} ${inter.variable} ${patrick.variable}`}>
      <body>
        <noscript>
          <style>{".pre-curtain{display:none!important}.faq-panel{height:auto!important;opacity:1!important}.m-char{opacity:1!important}"}</style>
        </noscript>
        <JsonLd data={siteJsonLd(lang)} />
        {UMAMI_ID && <Script src={UMAMI_SRC} data-website-id={UMAMI_ID} strategy="lazyOnload" />}
        <I18nProvider lang={lang}>
          <Preloader />
          <SmoothScroll />
          <Cursor />
          <Header />
          <main>{children}</main>
          <Footer />
          <PageCurtain />
          <Shortcuts />
        </I18nProvider>
      </body>
    </html>
  );
}
