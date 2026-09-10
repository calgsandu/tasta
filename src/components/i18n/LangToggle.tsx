"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "./I18nProvider";
import { LANGS } from "@/lib/strings";
import { localizedAlternate } from "@/lib/routes";
import { thock } from "@/lib/thock";

export function LangToggle() {
  const { lang } = useI18n();
  const pathname = usePathname();

  // The two locales are separate root layouts, so switching is a full document load, not a client
  // transition. Tell the next document's preloader to show itself instead of skipping on the
  // "already seen this session" flag — the wait is real, and the word arrives in the new language.
  const announceReload = (code: string) => {
    thock();
    if (code === lang) return;
    try {
      sessionStorage.setItem("tasta-show-loader", "1");
    } catch {}
  };

  return (
    <div className="flex items-center gap-1.5" role="group" aria-label="Language">
      {LANGS.map((code) => (
        <Link
          key={code}
          href={localizedAlternate(pathname, code)}
          hrefLang={code}
          lang={code}
          data-cursor="hover"
          onClick={() => announceReload(code)}
          aria-current={lang === code ? "page" : undefined}
          className={`key h-9 w-9 text-xs ${lang === code ? "" : "key--paper"}`}
          style={{ "--key-travel": "3px" } as React.CSSProperties}
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
