"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useT } from "@/components/i18n/I18nProvider";
import { sendEmailLead, type SendResult } from "@/lib/contact-client";
import { SITE } from "@/lib/site";
import { thock } from "@/lib/thock";

type Status = "idle" | "sending" | SendResult;

/** Email in, Enter, done. */
export function ContactPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const renderedAt = useRef(0);
  const t = useT();
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(".ct-reveal", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", delay: 0.2 });
    },
    { scope: rootRef }
  );

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending" || status === "sent") return;
    thock();
    setStatus("sending");
    const fields = new FormData(e.currentTarget);
    if (fields.get("website")) {
      setStatus("sent");
      return;
    }
    setStatus(await sendEmailLead(String(fields.get("email") ?? ""), renderedAt.current));
  };

  return (
    <div ref={rootRef} className="page-pad grid gap-12 pb-[var(--section-gap)] pt-32 md:grid-cols-[1fr_1.1fr] md:gap-20">
      <div>
        <h1 className="ct-reveal t-display text-[clamp(3.2rem,9vw,7.5rem)]">{t("contact.title")}</h1>
        <p className="ct-reveal t-lead mt-5 max-w-sm">{t("contact.sub")}</p>
      </div>
      <div className="md:pt-6">
        {status === "sent" ? (
          <div className="ct-reveal">
            <span className="key key--caret is-pressed w-20 text-3xl">↵</span>
            <p className="t-display mt-8 text-[clamp(1.8rem,4vw,3rem)]">{t("contact.sent")}</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="flex max-w-xl flex-col gap-6">
            <div className="ct-reveal">
              <label htmlFor="ct-email" className="field-label">{t("contact.email")}</label>
              <input id="ct-email" name="email" type="email" required autoComplete="email" inputMode="email" className="field-input text-2xl" placeholder={t("kb.placeholder")} onKeyDown={() => thock()} />
            </div>
            <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-0 overflow-hidden">
              <label htmlFor="ct-website">Website</label>
              <input id="ct-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="ct-reveal">
              <button type="submit" className="btn-key btn-key--enter min-w-[200px] justify-center text-xl" disabled={status === "sending"} data-cursor="hover">
                {status === "sending" ? t("contact.sending") : t("contact.send")} <span aria-hidden="true">↵</span>
              </button>
              {(status === "error" || status === "invalid") && (
                <p role="alert" className="mt-4 text-sm" style={{ color: "var(--caret)" }}>{t(status === "invalid" ? "contact.invalid" : "contact.error")}</p>
              )}
              <p className="mt-8 text-sm" style={{ color: "var(--fg-dim)" }}>
                {t("contact.direct")}{" "}
                <a href={`mailto:${SITE.email}`} className="btn-text" data-cursor="hover">{SITE.email}</a>
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
