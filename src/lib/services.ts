import type { StaticImageData } from "next/image";

import type { StringKey } from "@/lib/strings";

import svcAds from "../../public/img/svc-ads.jpg";
import svcAi from "../../public/img/svc-ai.jpg";
import svcAuto from "../../public/img/svc-auto.jpg";
import svcWeb from "../../public/img/svc-web.jpg";

export type ServiceId = "web" | "auto" | "ai" | "ads";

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
  body: StringKey[];
  who: StringKey;
}[] = [
  { id: "web", legend: "W", hotkey: "w", title: "keys.web.title", line: "keys.web.line", img: svcWeb,
    deliverables: ["servicesPage.web.d1", "servicesPage.web.d2", "servicesPage.web.d3", "servicesPage.web.d4"],
    lead: "svc.web.lead", seoTitle: "svc.web.seoTitle", body: ["svc.web.p1", "svc.web.p2"], who: "svc.web.who" },
  { id: "auto", legend: "A", hotkey: "a", title: "keys.auto.title", line: "keys.auto.line", img: svcAuto,
    deliverables: ["servicesPage.auto.d1", "servicesPage.auto.d2", "servicesPage.auto.d3", "servicesPage.auto.d4"],
    lead: "svc.auto.lead", seoTitle: "svc.auto.seoTitle", body: ["svc.auto.p1", "svc.auto.p2"], who: "svc.auto.who" },
  { id: "ai", legend: "I", hotkey: "i", title: "keys.ai.title", line: "keys.ai.line", img: svcAi,
    deliverables: ["servicesPage.ai.d1", "servicesPage.ai.d2", "servicesPage.ai.d3", "servicesPage.ai.d4"],
    lead: "svc.ai.lead", seoTitle: "svc.ai.seoTitle", body: ["svc.ai.p1", "svc.ai.p2"], who: "svc.ai.who" },
  { id: "ads", legend: "⇧", hotkey: "Shift", title: "keys.ads.title", line: "keys.ads.line", img: svcAds,
    deliverables: ["servicesPage.ads.d1", "servicesPage.ads.d2", "servicesPage.ads.d3", "servicesPage.ads.d4"],
    lead: "svc.ads.lead", seoTitle: "svc.ads.seoTitle", body: ["svc.ads.p1", "svc.ads.p2"], who: "svc.ads.who" },
];

export const FAQ: { q: StringKey; a: StringKey }[] = [
  { q: "servicesPage.faq.1.q", a: "servicesPage.faq.1.a" },
  { q: "servicesPage.faq.3.q", a: "servicesPage.faq.3.a" },
  { q: "servicesPage.faq.4.q", a: "servicesPage.faq.4.a" },
];
