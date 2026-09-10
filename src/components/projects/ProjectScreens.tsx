"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useT } from "@/components/i18n/I18nProvider";
import type { Project } from "@/lib/projects";

gsap.registerPlugin(ScrollTrigger);

/** Real screens from the live product, each in a browser frame with a caption. */
export function ProjectScreens({ project }: { project: Project }) {
  const rootRef = useRef<HTMLElement>(null);
  const t = useT();
  const screens = project.screens ?? [];

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.utils.toArray<HTMLElement>(".ps-item").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 82%", once: true } }
        );
      });
    },
    { scope: rootRef, dependencies: [project.id] }
  );

  if (screens.length === 0) return null;

  return (
    <section ref={rootRef} className="page-pad py-[var(--section-gap)]">
      <h2 className="t-display text-[clamp(2rem,4.4vw,3.6rem)]">{t("projectsPage.screens")}</h2>

      <ul className="mt-10 grid gap-10 md:grid-cols-2 md:gap-x-8 lg:gap-x-12">
        {screens.map((s, i) => (
          <li key={s.caption} className={`ps-item ${i % 3 === 0 ? "md:col-span-2" : ""}`}>
            <div className="mock-screen">
              <div className="mock-bar">
                <span /><span /><span />
                <span className="mock-url">{project.url?.replace("https://", "").replace(/\/.*$/, "")}</span>
              </div>
              <div className="relative aspect-[1440/900] overflow-hidden">
                <Image
                  src={s.src}
                  alt={t(s.caption)}
                  fill
                  sizes={i % 3 === 0 ? "(min-width:1280px) 1100px, 100vw" : "(min-width:768px) 46vw, 100vw"}
                  placeholder="blur"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <p className="mt-4 text-base" style={{ color: "var(--fg-dim)" }}>{t(s.caption)}</p>
          </li>
        ))}
      </ul>

      <p className="hairline mt-14 max-w-xl pt-6 text-base" style={{ color: "var(--fg-dim)" }}>
        <strong className="block font-semibold" style={{ color: "var(--fg)" }}>{t("projectsPage.admin")}</strong>
        <span className="mt-1 block">{t("projectsPage.adminNote")}</span>
      </p>
    </section>
  );
}
