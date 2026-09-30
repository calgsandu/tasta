import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";

export function LegalPage({
  title,
  updated,
  jsonLd,
  children,
}: {
  title: string;
  updated: string;
  jsonLd?: unknown;
  children: ReactNode;
}) {
  return (
    <section className="page-pad pb-[var(--section-gap)] pt-36 md:pt-44">
      {jsonLd ? <JsonLd data={jsonLd} /> : null}
      <h1 className="t-display max-w-[16ch] text-[clamp(2.4rem,6vw,5rem)]">{title}</h1>
      <p className="mt-6 text-sm" style={{ color: "var(--fg-dim)" }}>{updated}</p>
      <div className="legal-prose mt-14 max-w-2xl">{children}</div>
    </section>
  );
}
