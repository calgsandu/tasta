"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { go } from "@/components/experience/PageCurtain";
import { rainKeys } from "@/components/experience/KeyRain";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { localizedPath } from "@/lib/routes";
import { PROJECTS } from "@/lib/projects";
import { SERVICES } from "@/lib/services";
import { KeyLegend } from "@/components/brand/KeyLegend";
import { thock } from "@/lib/thock";

const HUD = [
  { k: "w", label: "W" },
  { k: "a", label: "A" },
  { k: "i", label: "I" },
  { k: "shift", label: "⇧" },
  { k: "enter", label: "↵" },
  { k: "?", label: "?" },
] as const;

function isTyping(e: KeyboardEvent) {
  const t = e.target as HTMLElement;
  return t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable || document.documentElement.dataset.kbFocus === "1";
}

/** Global keyboard layer: W/A/I/⇧ services, 1-4 process, Enter contact, Esc home, ? overlay, "tasta" easter egg. */
export function Shortcuts() {
  const t = useT();
  const { lang } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lit, setLit] = useState<string | null>(null);

  useEffect(() => {
    let buffer = "";
    const flash = (k: string) => {
      setLit(k);
      window.setTimeout(() => setLit((v) => (v === k ? null : v)), 160);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") {
        if (open) {
          setOpen(false);
          return;
        }
        if (pathname !== localizedPath("home", lang)) go(localizedPath("home", lang));
        return;
      }
      if (isTyping(e)) return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;

      buffer = (buffer + (e.key.length === 1 ? e.key.toLowerCase() : "")).slice(-5);
      if (buffer === "tasta") {
        buffer = "";
        rainKeys();
        setLit("egg");
        window.setTimeout(() => setLit(null), 2500);
        return;
      }

      if (key === "?") {
        thock();
        flash("?");
        setOpen((v) => !v);
        return;
      }
      if (open) return;

      const svc = SERVICES.find((s) => (s.hotkey === "Shift" ? e.key === "Shift" : s.hotkey === key));
      if (svc) {
        e.preventDefault();
        flash(svc.hotkey.toLowerCase());
        const onHome = pathname === localizedPath("home", lang);
        if (onHome) window.dispatchEvent(new CustomEvent("tasta:key", { detail: svc.id }));
        else go(`${localizedPath("services", lang)}#${svc.id}`);
        return;
      }
      // The FAQ claims the digits while it is on screen.
      if (/^[1-4]$/.test(key) && document.documentElement.dataset.faqFocus !== "1") {
        const id = PROJECTS[Number(key) - 1]?.id;
        if (!id) return;
        const onProjects = pathname === localizedPath("projects", lang);
        thock();
        go(`${onProjects ? "" : localizedPath("projects", lang)}#${id}`);
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        flash("enter");
        go(localizedPath("contact", lang));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, pathname, lang]);

  return (
    <>
      {/* HUD: desktop only */}
      <div className="hud hidden lg:flex" aria-hidden="true">
        {HUD.map(({ k, label }) => (
          <span key={k} className={`key key--paper w-8 text-xs ${lit === k ? "is-pressed key--caret" : ""}`} style={{ "--key-travel": "2px" } as React.CSSProperties}>
            <KeyLegend ch={label} />
          </span>
        ))}
        {lit === "egg" && <span className="ml-2 text-xs font-semibold" style={{ color: "var(--caret)" }}>{t("sc.egg")}</span>}
      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[140] grid place-items-center px-6 transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        style={{ background: "color-mix(in srgb, var(--paper) 92%, transparent)" }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcuts-title"
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      >
        <div className="w-full max-w-md" onClick={(e) => e.stopPropagation()}>
          {/* Not a heading: the overlay is in every page's HTML, and an h2 here would put
              "Shortcuts" into the outline of every page a crawler reads. */}
          <p id="shortcuts-title" className="t-display text-4xl">{t("sc.title")}</p>
          <ul className="mt-8 flex flex-col gap-4">
            {[
              { keys: ["W", "A", "I", "⇧"], label: t("sc.services") },
              { keys: ["1", "2", "3", "4"], label: t("sc.projects") },
              { keys: ["↵"], label: t("sc.contact") },
              { keys: ["Esc"], label: t("sc.home") },
              { keys: ["?"], label: t("sc.help") },
            ].map((row) => (
              <li key={row.label} className="flex items-center justify-between gap-6">
                <span className="flex gap-1.5">
                  {row.keys.map((k) => (
                    <span key={k} className={`key ${k === "↵" ? "key--caret" : ""} h-9 min-w-9 px-2 text-sm`} style={{ "--key-travel": "3px", aspectRatio: "auto" } as React.CSSProperties}><KeyLegend ch={k} /></span>
                  ))}
                </span>
                <span className="font-medium">{row.label}</span>
              </li>
            ))}
          </ul>
          <button type="button" className="btn-key btn-key--paper mt-8 text-sm" onClick={() => setOpen(false)}>
            {t("sc.close")} <span aria-hidden="true">Esc</span>
          </button>
        </div>
      </div>
    </>
  );
}
