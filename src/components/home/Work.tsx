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

/** Live projects staged as laptop + phone mockups. Desktop: sticky horizontal strip; mobile: stack. */
export function Work() {
  const rootRef = useRef<HTMLElement>(null);
  const t = useT();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const track = rootRef.current!.querySelector<HTMLElement>(".work-track")!;
        const distance = () => track.scrollWidth - window.innerWidth;
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: rootRef.current, start: "top top", end: () => `+=${distance()}`, scrub: 0.6, invalidateOnRefresh: true },
        });
      });
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        rootRef.current!.querySelectorAll<HTMLElement>(".work-stage").forEach((stage) => {
          const rx = gsap.quickTo(stage, "rotationX", { duration: 0.6, ease: "power3" });
          const ry = gsap.quickTo(stage, "rotationY", { duration: 0.6, ease: "power3" });
          const phone = stage.querySelector<HTMLElement>(".mock-phone");
          const px = phone ? gsap.quickTo(phone, "x", { duration: 0.8, ease: "power3" }) : null;
          const py = phone ? gsap.quickTo(phone, "y", { duration: 0.8, ease: "power3" }) : null;
          stage.addEventListener("pointermove", (e) => {
            const r = stage.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            ry(nx * 8);
            rx(-ny * 6);
            px?.(nx * -14);
            py?.(ny * -10);
          });
          stage.addEventListener("pointerleave", () => {
            rx(0);
            ry(0);
            px?.(0);
            py?.(0);
          });
        });
      }
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="relative md:h-[calc(100vh+300vw)]" id="lucrari">
      <div className="md:sticky md:top-0 md:h-[100dvh] md:overflow-hidden">
        <div className="page-pad pt-[var(--section-gap)] md:pt-24">
          <h2 className="t-display text-[clamp(2.4rem,5vw,4.6rem)]">{t("work.title")}</h2>
          <p className="t-lead mt-3">{t("work.sub")}</p>
        </div>
        <div className="work-track page-pad flex flex-col gap-16 py-10 md:flex-row md:items-start md:gap-[5vw] md:pt-8">
          {PROJECTS.map((p) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener"
              onClick={() => thock()}
              data-cursor="hover"
              className="group block shrink-0 md:w-[66vw] lg:w-[56vw]"
              style={{ perspective: "1600px" }}
            >
              <div className="work-stage relative overflow-visible rounded-[28px] px-[5%] pb-[4%] pt-[6%]" style={{ background: "var(--paper-2)" }}>
                {/* Laptop */}
                <div className="mock-laptop w-[84%]">
                  <div className="mock-screen">
                    <div className="mock-bar">
                      <span /><span /><span />
                      <span className="mock-url">{p.url.replace("https://", "")}</span>
                    </div>
                    <div className="relative aspect-[1440/900] overflow-hidden">
                      <Image src={p.desktop} alt={p.name} fill sizes="(min-width:1280px) 760px, (min-width:768px) 56vw, 100vw" className="object-cover object-top" />
                    </div>
                  </div>
                  <div className="mock-base" />
                </div>
                {/* Phone */}
                <div className="mock-phone absolute bottom-[4%] right-[4%] w-[21%]">
                  <div className="mock-phone-body">
                    <span className="mock-island" />
                    <div className="relative aspect-[390/844] overflow-hidden rounded-[9%]">
                      <Image src={p.mobile} alt="" fill sizes="(min-width:768px) 190px, 24vw" className="object-cover object-top" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-7 flex items-start justify-between gap-6">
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
