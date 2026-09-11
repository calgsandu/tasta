"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useT } from "@/components/i18n/I18nProvider";
import { sendEmailLead, type SendResult } from "@/lib/contact-client";
import { SITE } from "@/lib/site";
import type { StringKey } from "@/lib/strings";
import { thock } from "@/lib/thock";
import { track } from "@/lib/analytics";
import { KeyLegend } from "@/components/brand/KeyLegend";

const ROWS = [
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l", "@"],
  ["z", "x", "c", "v", "b", "n", "m", ".", "-", "⌫"],
  ["_", "space", "↵"],
];

type Status = "idle" | "sending" | SendResult;

type Props = { title?: StringKey; sub?: StringKey; id?: string; tall?: boolean };

/**
 * On-screen keyboard backed by a real <input type="email">, so autofill,
 * screen readers and plain typing all work. The keys mirror that field.
 */
export function Keyboard({ title = "kb.title", sub = "kb.sub", id = "tastatura", tall = false }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const t = useT();
  const [text, setText] = useState("");
  const [lit, setLit] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const [typing, setTyping] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const textRef = useRef("");
  const statusRef = useRef<Status>("idle");
  const renderedAt = useRef(0);
  const startedRef = useRef(false);

  const update = (next: string) => {
    textRef.current = next.slice(0, 80);
    setText(textRef.current);
    if (textRef.current && !startedRef.current) {
      startedRef.current = true;
      track("lead_started");
    }
    if (statusRef.current === "invalid" || statusRef.current === "error") {
      statusRef.current = "idle";
      setStatus("idle");
    }
  };

  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);

  const submit = () => {
    if (statusRef.current === "sending" || statusRef.current === "sent") return;
    statusRef.current = "sending";
    setStatus("sending");
    track("lead_submitted");
    void sendEmailLead(textRef.current, renderedAt.current).then((r) => {
      statusRef.current = r;
      setStatus(r);
      track(r === "sent" ? "lead_sent" : `lead_${r}`);
    });
  };

  const press = (k: string) => {
    if (statusRef.current === "sent") return;
    thock();
    setLit(k);
    window.setTimeout(() => setLit((v) => (v === k ? null : v)), 130);
    if (k === "↵") {
      submit();
      return;
    }
    if (k === "⌫") update(textRef.current.slice(0, -1));
    else if (k === "space") return;
    else if (k.length === 1) update(textRef.current + k);
  };

  // The section owns the screen: mark it so global shortcuts stand down.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const on = entry.intersectionRatio > 0.55;
        setInView(on);
        document.documentElement.dataset.kbFocus = on ? "1" : "";
        // A focused link (e.g. the logo after a click) would swallow Enter and navigate.
        if (on && document.activeElement !== inputRef.current) (document.activeElement as HTMLElement | null)?.blur();
      },
      { threshold: [0, 0.55, 1] }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      document.documentElement.dataset.kbFocus = "";
    };
  }, []);

  // Type anywhere on the page: forward keys into the field when it isn't focused.
  useEffect(() => {
    if (!inView) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement;
      if (target === inputRef.current || target.tagName === "INPUT" || target.tagName === "TEXTAREA") return;
      if (e.key === "Enter") {
        e.preventDefault();
        press("↵");
      } else if (e.key === "Backspace") press("⌫");
      else if (e.key === " ") e.preventDefault();
      else if (e.key.length === 1 && /[a-z0-9@._+-]/i.test(e.key)) press(e.key.toLowerCase());
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    thock();
    submit();
  };

  const line =
    status === "sent" ? t("contact.sent")
    : status === "sending" ? t("contact.sending")
    : status === "invalid" ? t("contact.invalid")
    : status === "error" ? t("contact.error")
    : null;

  const sent = status === "sent";
  // On /contact this section is the page, so it owns the h1.
  const Heading = tall ? "h1" : "h2";

  return (
    <section ref={rootRef} className={`chapter-ink page-pad ${tall ? "flex min-h-[100dvh] flex-col justify-center pb-16 pt-28" : "py-[var(--section-gap)]"}`} id={id}>
      <div>
        <Heading className={`t-display ${tall ? "text-[clamp(3rem,7vw,6.5rem)]" : "text-[clamp(2.4rem,5vw,4.6rem)]"}`}>{t(title)}</Heading>
        <p className="t-lead mt-3 max-w-md">{t(sub)}</p>
      </div>
      {/* The typed email is the keyboard's screen: centred over the keys, not off in a column. */}
      <form onSubmit={onSubmit} noValidate className="mt-10 text-center">
        <label htmlFor={`${id}-email`} className="sr-only">
          {t("contact.email")}
        </label>
        {sent ? (
          <p className="t-display min-h-[1.3em] break-all text-[clamp(1.6rem,3.2vw,2.8rem)]" style={{ color: "var(--caret)" }} aria-live="polite">
            {line}
          </p>
        ) : (
          <span className="t-display flex flex-wrap items-baseline justify-center text-[clamp(1.6rem,3.2vw,2.8rem)]">
            {/* The mirror sizes the field to its content so the caret can sit right after it. */}
            <span className="kb-field">
              <span className="kb-mirror" aria-hidden="true">
                {text || t("kb.placeholder")}
              </span>
              <input
                ref={inputRef}
                id={`${id}-email`}
                name="email"
                type="email"
                size={1}
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                autoCapitalize="none"
                enterKeyHint="send"
                placeholder={t("kb.placeholder")}
                value={text}
                onChange={(e) => update(e.target.value.toLowerCase())}
                onKeyDown={(e) => {
                  if (e.key.length === 1 || e.key === "Backspace") thock();
                }}
                onFocus={() => setTyping(true)}
                onBlur={() => setTyping(false)}
                className="kb-input"
              />
            </span>
            {inView && !typing && <span className="caret" aria-hidden="true" />}
          </span>
        )}
        {line && !sent && (
          <p className="mt-2 text-sm" style={{ color: status === "sending" ? "var(--fg-dim)" : "var(--caret)" }} role={status === "sending" ? undefined : "alert"}>
            {line}
          </p>
        )}
        <button type="submit" className="sr-only" disabled={status === "sending" || sent}>
          {t("kb.send")}
        </button>
      </form>
      <div className="mt-8 flex flex-col items-center gap-1.5 md:gap-2 lg:gap-2.5" role="group" aria-label="Keyboard">
        {ROWS.map((row, ri) => (
          <div key={ri} className="flex w-full justify-center gap-1.5 md:gap-2 lg:gap-2.5">
            {row.map((k) => {
              const wide = k === "space" ? "flex-[6]" : k === "↵" ? "flex-[2]" : "flex-1";
              return (
                <button
                  key={k}
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    press(k);
                  }}
                  className={`key key--paper ${k === "↵" ? "key--caret" : ""} ${wide} h-10 text-sm md:h-12 md:text-base lg:h-14 lg:text-lg xl:h-16 xl:text-xl ${lit === k ? "is-pressed" : ""}`}
                  style={{ aspectRatio: "auto", maxWidth: k === "space" ? 460 : k === "↵" ? 150 : 72, "--key-travel": "4px" } as React.CSSProperties}
                  disabled={sent}
                >
                  {k === "space" ? "" : <KeyLegend ch={k} />}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-sm" style={{ color: "var(--fg-dim)" }}>
        <span>
          {t("contact.direct")} <a href={`mailto:${SITE.email}`} className="btn-text" data-cursor="hover">{SITE.email}</a>
        </span>
      </p>
    </section>
  );
}
