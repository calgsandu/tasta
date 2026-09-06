"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "./I18nProvider";
import { LANGS } from "@/lib/strings";
import { localizedAlternate } from "@/lib/routes";

export function LangToggle() {
  const { lang } = useI18n();
  const pathname = usePathname();
  return (
    <div className="flex items-center gap-1.5" role="group" aria-label="Language">
      {LANGS.map((code) => (
        <Link
          key={code}
          href={localizedAlternate(pathname, code)}
          hrefLang={code}
          lang={code}
          data-cursor="hover"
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
