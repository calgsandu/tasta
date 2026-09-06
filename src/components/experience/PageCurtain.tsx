"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import { Mark } from "@/components/brand/Logo";
import { scrollToTarget } from "@/components/experience/SmoothScroll";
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

export function PageCurtain() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const pending = useRef<string | null>(null);
  const pendingHash = useRef<string | null>(null);

  // Reveal after the route actually changed; then glide to a pending hash.
  useEffect(() => {
    const el = ref.current;
    if (!el || !pending.current) return;
    pending.current = null;
    const hash = pendingHash.current;
    pendingHash.current = null;
    window.scrollTo(0, 0);
    gsap.to(el, {
      yPercent: -100,
      duration: 0.7,
      ease: "expo.inOut",
      delay: 0.05,
      onComplete: () => {
        gsap.set(el, { yPercent: 100 });
        if (hash) scrollToTarget(`#${hash}`, -72, 1.6);
      },
    });
  }, [pathname]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.set(el, { yPercent: 100 });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    navigate = (href) => {
      const [path, hash] = href.split("#");
      if (reduce || pending.current) {
        router.push(href);
        return;
      }
      pending.current = href;
      pendingHash.current = hash ?? null;
      thock();
      // Push without the hash so the browser doesn't jump; the reveal scrolls there smoothly.
      gsap.fromTo(el, { yPercent: 100 }, { yPercent: 0, duration: 0.55, ease: "expo.inOut", onComplete: () => router.push(path || "/") });
    };
    return () => {
      navigate = null;
    };
  }, [router]);

  return (
    <div ref={ref} className="pointer-events-none fixed inset-0 z-[150] grid place-items-center" style={{ background: "var(--ink)" }} aria-hidden="true">
      <Mark size={56} inverted />
    </div>
  );
}
