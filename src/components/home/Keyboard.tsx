"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "@/components/i18n/I18nProvider";
import { sendEmailLead, type SendResult } from "@/lib/contact-client";
import { thock } from "@/lib/thock";

const ROWS = [
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l", "@"],
  ["z", "x", "c", "v", "b", "n", "m", ".", "-", "⌫"],
  ["_", "space", "↵"],
];

type Status = "idle" | "sending" | SendResult;

/** On-screen keyboard mirroring the physical one. Type your email, Enter sends the lead. */
export function Keyboard() {
  const rootRef = useRef<HTMLElement>(null);
  const t = useT();
  const [text, setText] = useState("");
  const [lit, setLit] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const textRef = useRef("");
  const statusRef = useRef<Status>("idle");
  const renderedAt = useRef(0);
  const update = (f: (v: string) => string) => {
    textRef.current = f(textRef.current);
    setText(textRef.current);
    if (statusRef.current === "invalid" || statusRef.current === "error") {
      statusRef.current = "idle";
      setStatus("idle");
    }
  };

  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);

  const press = (k: string) => {
    if (statusRef.current === "sent") return;
    thock();
    setLit(k);
    window.setTimeout(() => setLit((v) => (v === k ? null : v)), 130);
    if (k === "↵") {
      if (statusRef.current === "sending") return;
      statusRef.current = "sending";
      setStatus("sending");
      void sendEmailLead(textRef.current, renderedAt.current).then((r) => {
        statusRef.current = r;
        setStatus(r);
      });
      return;
    }
    if (k === "⌫") update((v) => v.slice(0, -1));
    else if (k === "space") return;
    else if (k.length === 1) update((v) => (v.length < 80 ? v + k : v));
  };

  // Capture physical keys only while the section owns the screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const on = entry.intersectionRatio > 0.55;
        setFocused(on);
        document.documentElement.dataset.kbFocus = on ? "1" : "";
        // A focused link (e.g. the logo after a click) would swallow Enter and navigate.
        if (on) (document.activeElement as HTMLElement | null)?.blur();
      },
      { threshold: [0, 0.55, 1] }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      document.documentElement.dataset.kbFocus = "";
    };
  }, []);

  useEffect(() => {
    if (!focused) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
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
  }, [focused]);

  const line =
    status === "sent" ? t("contact.sent")
    : status === "sending" ? t("contact.sending")
    : status === "invalid" ? t("contact.invalid")
    : status === "error" ? t("contact.error")
    : null;

  return (
    <section ref={rootRef} className="chapter-ink page-pad py-[var(--section-gap)]" id="tastatura">
      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-end">
        <div>
          <h2 className="t-display text-[clamp(2.4rem,5vw,4.6rem)]">{t("kb.title")}</h2>
          <p className="t-lead mt-3">{t("kb.sub")}</p>
        </div>
        <div>
          <p className="t-display min-h-[1.3em] break-all text-[clamp(1.6rem,3.2vw,2.8rem)]" aria-live="polite">
            {status === "sent" ? (
              <span style={{ color: "var(--caret)" }}>{line}</span>
            ) : (
              <>
                {text || <span style={{ color: "var(--fg-dim)" }}>{t("kb.placeholder")}</span>}
                {focused && <span className="caret" aria-hidden="true" />}
              </>
            )}
          </p>
          {line && status !== "sent" && (
            <p className="mt-2 text-sm" style={{ color: status === "sending" ? "var(--fg-dim)" : "var(--caret)" }} role={status === "sending" ? undefined : "alert"}>
              {line}
            </p>
          )}
        </div>
      </div>
      <div className="mt-10 flex flex-col items-center gap-1.5 md:gap-2.5" role="group" aria-label="Keyboard">
        {ROWS.map((row, ri) => (
          <div key={ri} className="flex w-full justify-center gap-1.5 md:gap-2.5">
            {row.map((k) => {
              const wide = k === "space" ? "flex-[6]" : k === "↵" ? "flex-[2]" : "flex-1";
              return (
                <button
                  key={k}
                  type="button"
                  tabIndex={-1}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    press(k);
                  }}
                  className={`key key--paper ${k === "↵" ? "key--caret" : ""} ${wide} h-10 max-w-[64px] text-sm md:h-14 md:text-lg ${lit === k ? "is-pressed" : ""}`}
                  style={{ aspectRatio: "auto", "--key-travel": "4px", ...(k === "space" ? { maxWidth: 420 } : k === "↵" ? { maxWidth: 140 } : {}) } as React.CSSProperties}
                  aria-label={k === "space" ? "space" : k}
                  disabled={status === "sent"}
                >
                  {k === "space" ? "" : k}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-sm md:hidden" style={{ color: "var(--fg-dim)" }}>
        <button type="button" className="btn-text" onClick={() => press("↵")}>{t("kb.send")} ↵</button>
      </p>
    </section>
  );
}
