"use client";

import { useEffect, useRef, useState } from "react";
import { TransitionLink as Link } from "@/components/experience/TransitionLink";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LogoWord } from "@/components/brand/Logo";
import { LangToggle } from "@/components/i18n/LangToggle";
import { SoundToggle } from "@/components/chrome/SoundToggle";
import { useI18n, useT } from "@/components/i18n/I18nProvider";
import { localizedPath, type RouteKey } from "@/lib/routes";
import { thock } from "@/lib/thock";

gsap.registerPlugin(ScrollTrigger);

const NAV = [
  { route: "services", key: "nav.services" },
  { route: "projects", key: "nav.projects" },
  { route: "guides", key: "nav.guides" },
  { route: "about", key: "nav.about" },
  { route: "contact", key: "nav.contact" },
] as const;

export function Header() {
  const t = useT();
  const { lang } = useI18n();
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const header = headerRef.current;
    if (!header || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const show = gsap.from(header, { yPercent: -120, duration: 0.4, ease: "power2.out", paused: true }).progress(1);
    const trigger = ScrollTrigger.create({
      start: "top top",
      end: "max",
      onUpdate: (self) => {
        if (self.direction === -1) show.play();
        else if (self.scroll() > 120) show.reverse();
      },
    });
    return () => {
      trigger.kill();
      show.kill();
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        className="page-pad fixed inset-x-0 top-0 z-[90] flex h-[72px] items-center justify-between"
      >
        <Link href={localizedPath("home", lang)} aria-label="Tasta" data-cursor="hover" onClick={() => thock()}>
          <LogoWord />
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {NAV.map(({ route, key }) => {
            const href = localizedPath(route as RouteKey, lang);
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                data-cursor="hover"
                onClick={() => thock()}
                className="font-semibold transition-colors duration-300"
                style={{
                  color: active ? "var(--caret)" : "var(--fg)",
                  textDecorationLine: active ? "underline" : "none",
                  textUnderlineOffset: "0.3em",
                  textDecorationThickness: "2px",
                }}
              >
                {t(key)}
              </Link>
            );
          })}
          <div className="ml-2 flex items-center gap-1.5">
            <LangToggle />
            <SoundToggle />
          </div>
        </nav>
        <button
          type="button"
          className="key key--paper h-10 w-10 text-lg md:hidden"
          style={{ "--key-travel": "3px" } as React.CSSProperties}
          onClick={() => {
            thock();
            setOpen((v) => !v);
          }}
          aria-expanded={open}
          aria-label={open ? t("nav.close") : t("nav.menu")}
        >
          {open ? "×" : "≡"}
        </button>
      </header>

      <div
        className={`fixed inset-0 z-[85] flex flex-col justify-center gap-3 px-6 transition-opacity duration-500 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        style={{ background: "var(--paper)" }}
        aria-hidden={!open}
      >
        {NAV.map(({ route, key }, i) => {
          const href = localizedPath(route as RouteKey, lang);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => thock()}
              className="t-display py-2 text-[3.25rem]"
              style={{
                transition: `transform 0.6s var(--ease-out-expo) ${i * 70}ms, opacity 0.6s ${i * 70}ms`,
                transform: open ? "translateY(0)" : "translateY(30px)",
                opacity: open ? 1 : 0,
              }}
            >
              {t(key)}
            </Link>
          );
        })}
        <div className="mt-8 flex items-center gap-2">
          <LangToggle />
          <SoundToggle />
        </div>
      </div>
    </>
  );
}
