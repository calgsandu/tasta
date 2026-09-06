"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useT } from "@/components/i18n/I18nProvider";
import { PROJECTS } from "@/lib/projects";
import { thock } from "@/lib/thock";

gsap.registerPlugin(ScrollTrigger);

/** Live projects as browser + phone mockups. Desktop: sticky horizontal strip; mobile: stack. */
export function Work() {
  const rootRef = useRef<HTMLElement>(null);
  const t = useT();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const track = rootRef.current!.querySelector<HTMLElement>(".work-track")!;
        const distance = () => track.scrollWidth - window.innerWidth + parseFloat(getComputedStyle(track).paddingLeft) * 2;
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: rootRef.current, start: "top top", end: () => `+=${distance()}`, scrub: 0.6, invalidateOnRefresh: true },
        });
      });
      // Pointer tilt on cards (fine pointers only).
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        rootRef.current!.querySelectorAll<HTMLElement>(".work-card").forEach((card) => {
          const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3" });
          const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3" });
          card.addEventListener("pointermove", (e) => {
            const r = card.getBoundingClientRect();
            ry(((e.clientX - r.left) / r.width - 0.5) * 10);
            rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
          });
          card.addEventListener("pointerleave", () => {
            rx(0);
            ry(0);
          });
        });
      }
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="relative md:h-[calc(100vh+260vw)]" id="lucrari">
      <div className="md:sticky md:top-0 md:h-[100dvh] md:overflow-hidden">
        <div className="page-pad pt-[var(--section-gap)] md:pt-24">
          <h2 className="t-display text-[clamp(2.4rem,5vw,4.6rem)]">{t("work.title")}</h2>
          <p className="t-lead mt-3">{t("work.sub")}</p>
        </div>
        <div className="work-track page-pad flex flex-col gap-14 py-12 md:flex-row md:items-start md:gap-[6vw] md:pt-10">
          {PROJECTS.map((p) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener"
              onClick={() => thock()}
              data-cursor="hover"
              className="work-card group block shrink-0 md:w-[64vw] lg:w-[52vw]"
              style={{ transformStyle: "preserve-3d", perspective: "1200px" }}
            >
              <div className="relative">
                <div className="frame-browser">
                  <div className="frame-bar">
                    <span /><span /><span />
                    <span className="frame-url">{p.url.replace("https://", "")}</span>
                  </div>
                  <div className="relative aspect-[1440/640] overflow-hidden">
                    <Image src={p.desktop} alt={p.name} fill sizes="(min-width:768px) 60vw, 100vw" className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]" />
                  </div>
                </div>
                <div className="frame-phone absolute -bottom-6 right-2 w-[26%] md:-bottom-8 md:right-[-4%] md:w-[24%]">
                  <div className="relative aspect-[390/600] overflow-hidden rounded-[18%_18%_0_0] md:rounded-[14%_14%_0_0]">
                    <Image src={p.mobile} alt="" fill sizes="20vw" className="object-cover object-top" />
                  </div>
                </div>
              </div>
              <div className="mt-12 flex items-start justify-between gap-6 md:mt-14">
                <div>
                  <h3 className="t-display text-3xl md:text-4xl">{p.name}</h3>
                  <p className="mt-2 max-w-md" style={{ color: "var(--fg-dim)" }}>{t(p.blurb)}</p>
                </div>
                <span className="key key--paper w-12 shrink-0 text-lg transition-transform group-hover:-translate-y-0.5 group-active:translate-y-1" aria-hidden="true">↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
