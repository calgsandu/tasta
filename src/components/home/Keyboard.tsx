"use client";

import { useEffect, useRef, useState } from "react";
import { go } from "@/components/experience/PageCurtain";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { localizedPath } from "@/lib/routes";
import { thock } from "@/lib/thock";

const ROWS = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["⇧", "z", "x", "c", "v", "b", "n", "m", "⌫"],
  ["space", "↵"],
];

/** On-screen keyboard mirroring the physical one. Typed text goes to /contact via ?m=. */
export function Keyboard() {
  const rootRef = useRef<HTMLElement>(null);
  const t = useT();
  const { lang } = useI18n();
  const [text, setText] = useState("");
  const [lit, setLit] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);
  const textRef = useRef("");
  const update = (f: (v: string) => string) => {
    textRef.current = f(textRef.current);
    setText(textRef.current);
  };

  const press = (k: string) => {
    thock();
    setLit(k);
    window.setTimeout(() => setLit((v) => (v === k ? null : v)), 130);
    if (k === "↵") {
      const m = textRef.current.trim();
      go(`${localizedPath("contact", lang)}${m ? `?m=${encodeURIComponent(m)}` : ""}`);
      return;
    }
    if (k === "⌫") update((v) => v.slice(0, -1));
    else if (k === "space") update((v) => (v.length < 140 ? v + " " : v));
    else if (k.length === 1) update((v) => (v.length < 140 ? v + k : v));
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
      if (e.key === "Enter") press("↵");
      else if (e.key === "Backspace") press("⌫");
      else if (e.key === " ") {
        e.preventDefault();
        press("space");
      } else if (e.key === "Shift") press("⇧");
      else if (e.key.length === 1 && /[\p{L}\p{N}.,!?'-]/u.test(e.key)) press(e.key);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focused, lang]);

  return (
    <section ref={rootRef} className="chapter-ink page-pad py-[var(--section-gap)]" id="tastatura">
      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-end">
        <div>
          <h2 className="t-display text-[clamp(2.4rem,5vw,4.6rem)]">{t("kb.title")}</h2>
          <p className="t-lead mt-3">{t("kb.sub")}</p>
        </div>
        <p className="t-display min-h-[2.4em] text-[clamp(1.6rem,3.2vw,2.8rem)]" aria-live="polite">
          {text || <span style={{ color: "var(--fg-dim)" }}>{t("kb.placeholder")}</span>}
          {focused && <span className="caret" aria-hidden="true" />}
        </p>
      </div>
      <div className="mt-10 flex flex-col items-center gap-1.5 md:gap-2.5" role="group" aria-label="Keyboard">
        {ROWS.map((row, ri) => (
          <div key={ri} className="flex w-full justify-center gap-1.5 md:gap-2.5">
            {row.map((k) => {
              const wide = k === "space" ? "flex-[6] max-w-[420px]" : k === "↵" ? "flex-[2] max-w-[140px]" : k === "⇧" || k === "⌫" ? "flex-[1.4]" : "flex-1";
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
