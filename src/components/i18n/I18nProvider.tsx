"use client";

import { createContext, useContext, type ReactNode } from "react";
import { STRINGS, type Lang, type StringKey } from "@/lib/strings";

type I18nContextValue = { lang: Lang; t: (key: StringKey) => string };

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children, lang }: { children: ReactNode; lang: Lang }) {
  const t = (key: StringKey) => STRINGS[lang][key];
  return <I18nContext.Provider value={{ lang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}

export function useT() {
  return useI18n().t;
}
