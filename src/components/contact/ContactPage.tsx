"use client";

import { ContactForm } from "@/components/contact/ContactForm";
import { useT } from "@/components/i18n/I18nProvider";

export function ContactPage() {
  const t = useT();
  return (
    <div className="page-pad grid gap-12 pb-[var(--section-gap)] pt-32 md:grid-cols-[1fr_1.2fr] md:gap-20">
      <div>
        <h1 className="t-display text-[clamp(3.2rem,9vw,7.5rem)]">{t("contact.title")}</h1>
        <p className="t-lead mt-5 max-w-sm">{t("contact.sub")}</p>
      </div>
      <ContactForm />
    </div>
  );
}
