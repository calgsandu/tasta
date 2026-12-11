"use client";

import Image from "next/image";
import type { Project } from "@/lib/projects";
import { KeyLegend } from "@/components/brand/KeyLegend";
import { useT } from "@/components/i18n/I18nProvider";

/** Laptop + phone mockup on a paper stage. Projects without screenshots get a ⌘K key instead. */
export function ProjectStage({ p, sizes = "(min-width:1280px) 760px, (min-width:1024px) 62vw, 100vw" }: { p: Project; sizes?: string }) {
  const t = useT();
  if (!p.desktop || !p.mobile) {
    return (
      <div className="work-stage grid aspect-[16/10] place-items-center rounded-[28px]" style={{ background: "var(--paper-2)" }}>
        <div className="flex gap-3">
          <span className="key w-[clamp(64px,9vw,120px)] text-[clamp(1.6rem,3.5vw,3rem)]"><KeyLegend ch="⌘" /></span>
          <span className="key key--caret w-[clamp(64px,9vw,120px)] text-[clamp(1.6rem,3.5vw,3rem)]">K</span>
        </div>
      </div>
    );
  }
  const kind = t(p.kind);
  return (
    <div className="work-stage relative overflow-visible rounded-[28px] px-[5%] pb-[4%] pt-[6%]" style={{ background: "var(--paper-2)" }}>
      <div className="mock-laptop w-[84%]">
        <div className="mock-screen">
          <div className="mock-bar">
            <span /><span /><span />
            <span className="mock-url">{p.url?.replace("https://", "").replace(/\/.*$/, "")}</span>
          </div>
          <div className="relative aspect-[1440/900] overflow-hidden">
            <Image src={p.desktop} alt={`${p.name} — ${kind}, ${t("proj.stage.desktop")}`} fill sizes={sizes} placeholder="blur" className="object-cover object-top" />
          </div>
        </div>
        <div className="mock-base" />
      </div>
      <div className="mock-phone absolute bottom-[4%] right-[4.5%] w-[20%]">
        <div className="mock-phone-body">
          <span className="mock-hole" />
          <div className="mock-phone-screen relative aspect-[390/844] overflow-hidden">
            <Image src={p.mobile} alt={`${p.name} — ${kind}, ${t("proj.stage.mobile")}`} fill sizes="(min-width:1024px) 190px, 24vw" placeholder="blur" className="object-cover object-top" />
          </div>
        </div>
      </div>
    </div>
  );
}
