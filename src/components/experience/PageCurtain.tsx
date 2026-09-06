"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import { scrollToTarget } from "@/components/experience/SmoothScroll";
import { useT } from "@/components/i18n/I18nProvider";
import { routeFromPath, type RouteKey } from "@/lib/routes";
import type { StringKey } from "@/lib/strings";
import { typeWord } from "@/lib/key-typing";
import { thock } from "@/lib/thock";

type Nav = (href: string) => void;
let navigate: Nav | null = null;

/** Curtain-covered navigation. Same-page hashes scroll instead. */
export function go(href: string) {
  const [path, hash] = href.split("#");
  if ((path === "" || path === window.location.pathname) && hash) {
    scrollToTarget(`#${hash}`);
    return;
  }
  if (navigate) navigate(href);
  else window.location.assign(href);
}

const LABEL: Record<RouteKey, StringKey> = {
  home: "sc.home",
  services: "nav.services",
  projects: "nav.projects",
  contact: "nav.contact",
  privacy: "footer.privacy",
  terms: "footer.terms",
};

export function PageCurtain() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const t = useT();
  const pending = useRef<string | null>(null);
  const pendingHash = useRef<string | null>(null);
  const typing = useRef<gsap.core.Timeline | null>(null);
  const routeReady = useRef(false);

  const reveal = () => {
    const el = ref.current;
    if (!el) return;
    const hash = pendingHash.current;
    pendingHash.current = null;
    pending.current = null;
    routeReady.current = false;
    const row = el.querySelector<HTMLElement>(".pc-row")!;
    gsap
      .timeline()
      .to(row, { opacity: 0, y: -8, duration: 0.22, ease: "power2.in" })
      .to(el, { yPercent: -100, duration: 0.7, ease: "expo.inOut", onComplete: () => gsap.set(el, { yPercent: 100 }) }, "-=0.05")
      .call(() => {
        if (hash) scrollToTarget(`#${hash}`, -72, 1.6);
      });
  };

  // Route changed: reveal once the word is typed (or right away if typing already finished).
  useEffect(() => {
    if (!pending.current) return;
    window.scrollTo(0, 0);
    routeReady.current = true;
    if (!typing.current || !typing.current.isActive()) reveal();
  }, [pathname]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.set(el, { yPercent: 100 });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const key = el.querySelector<HTMLElement>(".pc-key")!;
    const legend = el.querySelector<HTMLElement>(".pc-legend")!;
    const out = el.querySelector<HTMLElement>(".pc-out")!;
    const row = el.querySelector<HTMLElement>(".pc-row")!;

    navigate = (href) => {
      const [path, hash] = href.split("#");
      if (reduce || pending.current) {
        router.push(href);
        return;
      }
      pending.current = href;
      pendingHash.current = hash ?? null;
      routeReady.current = false;
      const route = routeFromPath(path || "/");
      const word = (route ? t(LABEL[route.key]) : path.replace(/^\//, "")).toLowerCase();
      thock();
      typing.current?.kill();
      const tl = gsap.timeline({
        onComplete: () => {
          if (routeReady.current) reveal();
        },
      });
      typing.current = tl;
      tl.fromTo(el, { yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: "expo.inOut", onComplete: () => router.push(path || "/") })
        .fromTo(row, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, "-=0.15");
      typeWord(tl, { key, legend, out }, word);
      // Safety: never hold the curtain more than 4s.
      tl.call(() => {
        window.setTimeout(() => {
          if (pending.current) reveal();
        }, 2500);
      });
    };
    return () => {
      navigate = null;
    };
  }, [router, t]);

  return (
    <div ref={ref} className="pointer-events-none fixed inset-0 z-[150] grid place-items-center" style={{ background: "var(--ink)", color: "var(--paper)" }} aria-hidden="true">
      <div className="pc-row flex items-center gap-4 opacity-0 md:gap-5">
        <div className="pc-key key key--paper w-14 text-xl md:w-[4.5rem] md:text-2xl" style={{ "--key-travel": "6px" } as React.CSSProperties}>
          <span className="pc-legend">T</span>
        </div>
        <p className="t-display min-w-[9ch] text-[1.75rem] md:text-[2.75rem]">
          <span className="pc-out" />
          <span className="caret" aria-hidden="true" />
        </p>
      </div>
    </div>
  );
}
