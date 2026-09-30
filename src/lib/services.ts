import type { StaticImageData } from "next/image";

import type { StringKey } from "@/lib/strings";

import svcAds from "../../public/img/svc-ads.jpg";
import svcAi from "../../public/img/svc-ai.jpg";
import svcAuto from "../../public/img/svc-auto.jpg";
import svcWeb from "../../public/img/svc-web.jpg";

export type ServiceId = "web" | "auto" | "ai" | "ads";

export type FaqItem = { q: StringKey; a: StringKey };

export const SERVICES: {
  id: ServiceId;
  legend: string;
  hotkey: string;
  title: StringKey;
  line: StringKey;
  img: StaticImageData;
  deliverables: StringKey[];
  lead: StringKey;
  seoTitle: StringKey;
  /** The detail page's h1: what the page is about, in the words people search with. */
  h1: StringKey;
  metaDesc: StringKey;
  /** schema.org serviceType, in English for every locale. */
  serviceType: string;
  body: StringKey[];
  who: StringKey;
  faq: FaqItem[];
}[] = [
  { id: "web", legend: "W", hotkey: "w", title: "keys.web.title", line: "keys.web.line", img: svcWeb,
    deliverables: ["servicesPage.web.d1", "servicesPage.web.d2", "servicesPage.web.d3", "servicesPage.web.d4"],
    lead: "svc.web.lead", seoTitle: "svc.web.seoTitle", h1: "svc.web.h1", metaDesc: "svc.web.metaDesc",
    serviceType: "Web development", body: ["svc.web.p1", "svc.web.p2"], who: "svc.web.who",
    faq: [
      { q: "svc.web.faq.1.q", a: "svc.web.faq.1.a" },
      { q: "svc.web.faq.2.q", a: "svc.web.faq.2.a" },
      { q: "svc.web.faq.3.q", a: "svc.web.faq.3.a" },
      { q: "svc.web.faq.4.q", a: "svc.web.faq.4.a" },
    ] },
  { id: "auto", legend: "A", hotkey: "a", title: "keys.auto.title", line: "keys.auto.line", img: svcAuto,
    deliverables: ["servicesPage.auto.d1", "servicesPage.auto.d2", "servicesPage.auto.d3", "servicesPage.auto.d4"],
    lead: "svc.auto.lead", seoTitle: "svc.auto.seoTitle", h1: "svc.auto.h1", metaDesc: "svc.auto.metaDesc",
    serviceType: "Business process automation", body: ["svc.auto.p1", "svc.auto.p2"], who: "svc.auto.who",
    faq: [
      { q: "svc.auto.faq.1.q", a: "svc.auto.faq.1.a" },
      { q: "svc.auto.faq.2.q", a: "svc.auto.faq.2.a" },
      { q: "svc.auto.faq.3.q", a: "svc.auto.faq.3.a" },
      { q: "svc.auto.faq.4.q", a: "svc.auto.faq.4.a" },
    ] },
  { id: "ai", legend: "I", hotkey: "i", title: "keys.ai.title", line: "keys.ai.line", img: svcAi,
    deliverables: ["servicesPage.ai.d1", "servicesPage.ai.d2", "servicesPage.ai.d3", "servicesPage.ai.d4"],
    lead: "svc.ai.lead", seoTitle: "svc.ai.seoTitle", h1: "svc.ai.h1", metaDesc: "svc.ai.metaDesc",
    serviceType: "AI integration", body: ["svc.ai.p1", "svc.ai.p2"], who: "svc.ai.who",
    faq: [
      { q: "svc.ai.faq.1.q", a: "svc.ai.faq.1.a" },
      { q: "svc.ai.faq.2.q", a: "svc.ai.faq.2.a" },
      { q: "svc.ai.faq.3.q", a: "svc.ai.faq.3.a" },
      { q: "svc.ai.faq.4.q", a: "svc.ai.faq.4.a" },
    ] },
  { id: "ads", legend: "⇧", hotkey: "Shift", title: "keys.ads.title", line: "keys.ads.line", img: svcAds,
    deliverables: ["servicesPage.ads.d1", "servicesPage.ads.d2", "servicesPage.ads.d3", "servicesPage.ads.d4"],
    lead: "svc.ads.lead", seoTitle: "svc.ads.seoTitle", h1: "svc.ads.h1", metaDesc: "svc.ads.metaDesc",
    serviceType: "Online advertising", body: ["svc.ads.p1", "svc.ads.p2"], who: "svc.ads.who",
    faq: [
      { q: "svc.ads.faq.1.q", a: "svc.ads.faq.1.a" },
      { q: "svc.ads.faq.2.q", a: "svc.ads.faq.2.a" },
      { q: "svc.ads.faq.3.q", a: "svc.ads.faq.3.a" },
      { q: "svc.ads.faq.4.q", a: "svc.ads.faq.4.a" },
    ] },
];

export const FAQ: FaqItem[] = [
  { q: "servicesPage.faq.1.q", a: "servicesPage.faq.1.a" },
  { q: "servicesPage.faq.3.q", a: "servicesPage.faq.3.a" },
  { q: "servicesPage.faq.4.q", a: "servicesPage.faq.4.a" },
  { q: "servicesPage.faq.start.q", a: "servicesPage.faq.start.a" },
];

/** Entity questions on /despre: the answers an assistant needs to describe the studio. */
export const ABOUT_FAQ: FaqItem[] = [
  { q: "about.faq.1.q", a: "about.faq.1.a" },
  { q: "about.faq.2.q", a: "about.faq.2.a" },
  { q: "about.faq.3.q", a: "about.faq.3.a" },
  { q: "about.faq.4.q", a: "about.faq.4.a" },
  { q: "about.faq.5.q", a: "about.faq.5.a" },
];
