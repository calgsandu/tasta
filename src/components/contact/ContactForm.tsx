"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useT } from "@/components/i18n/I18nProvider";
import type { Budget } from "@/lib/contact";
import { SITE } from "@/lib/site";
import type { StringKey } from "@/lib/strings";
import { thock } from "@/lib/thock";

const BUDGETS: { key: StringKey; value: Budget }[] = [
  { key: "contact.budget.s", value: "s" },
  { key: "contact.budget.m", value: "m" },
  { key: "contact.budget.l", value: "l" },
  { key: "contact.budget.na", value: "na" },
];

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const rootRef = useRef<HTMLDivElement>(null);
  const renderedAt = useRef(0);
  const t = useT();
  const [status, setStatus] = useState<Status>("idle");
  const [budget, setBudget] = useState<Budget>("na");

  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    renderedAt.current = Date.now();
    const m = new URLSearchParams(window.location.search).get("m");
    if (m && messageRef.current && !messageRef.current.value) messageRef.current.value = m;
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(".cf-field", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out", delay: 0.3 });
    },
    { scope: rootRef }
  );

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending" || status === "sent") return;
    thock();
    setStatus("sending");
    const fields = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.get("name"),
          email: fields.get("email"),
          message: fields.get("message"),
          budget,
          website: fields.get("website") || undefined,
          ts: renderedAt.current,
        }),
      });
      const body = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      setStatus(res.ok && body?.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div ref={rootRef} className="py-20">
        <span className="key key--caret is-pressed w-20 text-3xl">↵</span>
        <p className="t-display mt-8 text-[clamp(1.8rem,4vw,3rem)]">{t("contact.sent")}</p>
      </div>
    );
  }

  return (
    <div ref={rootRef}>
      <form onSubmit={onSubmit} className="flex max-w-2xl flex-col gap-9">
        <div className="cf-field">
          <label htmlFor="cf-name" className="field-label">{t("contact.name")}</label>
          <input id="cf-name" name="name" type="text" required autoComplete="name" className="field-input" onKeyDown={() => thock()} />
        </div>
        <div className="cf-field">
          <label htmlFor="cf-email" className="field-label">{t("contact.email")}</label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" className="field-input" onKeyDown={() => thock()} />
        </div>
        <div className="cf-field">
          <label htmlFor="cf-message" className="field-label">{t("contact.message")}</label>
          <textarea ref={messageRef} id="cf-message" name="message" required rows={4} placeholder={t("contact.messagePh")} className="field-input resize-none" onKeyDown={() => thock()} />
        </div>
        <fieldset className="cf-field">
          <legend className="field-label">{t("contact.budget")}</legend>
          <div className="mt-2 flex flex-wrap gap-3">
            {BUDGETS.map(({ key, value }) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  thock();
                  setBudget(value);
                }}
                data-cursor="hover"
                aria-pressed={budget === value}
                className={`btn-key text-sm ${budget === value ? "" : "btn-key--paper"}`}
                style={{ "--key-travel": "3px" } as React.CSSProperties}
              >
                {t(key)}
              </button>
            ))}
          </div>
        </fieldset>
        <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-0 overflow-hidden">
          <label htmlFor="cf-website">Website</label>
          <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="cf-field">
          <button type="submit" className="btn-key btn-key--enter min-w-[200px] justify-center text-xl" disabled={status === "sending"} data-cursor="hover">
            {status === "sending" ? t("contact.sending") : t("contact.send")} <span aria-hidden="true">↵</span>
          </button>
          {status === "error" && (
            <p role="alert" className="mt-4 text-sm" style={{ color: "var(--caret)" }}>{t("contact.error")}</p>
          )}
          <p className="mt-8 text-sm" style={{ color: "var(--fg-dim)" }}>
            {t("contact.direct")}{" "}
            <a href={`mailto:${SITE.email}`} className="btn-text" data-cursor="hover">{SITE.email}</a>
          </p>
        </div>
      </form>
    </div>
  );
}
