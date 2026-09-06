import type { StringKey } from "@/lib/strings";

export type ServiceId = "web" | "auto" | "ai" | "ads";

export const SERVICES: {
  id: ServiceId;
  legend: string;
  hotkey: string;
  title: StringKey;
  line: StringKey;
  img: string;
  deliverables: StringKey[];
  lead: StringKey;
  body: StringKey[];
  who: StringKey;
  price: StringKey;
}[] = [
  { id: "web", legend: "W", hotkey: "w", title: "keys.web.title", line: "keys.web.line", img: "/img/svc-web.jpg",
    deliverables: ["servicesPage.web.d1", "servicesPage.web.d2", "servicesPage.web.d3", "servicesPage.web.d4"],
    lead: "svc.web.lead", body: ["svc.web.p1", "svc.web.p2"], who: "svc.web.who", price: "svc.web.price" },
  { id: "auto", legend: "A", hotkey: "a", title: "keys.auto.title", line: "keys.auto.line", img: "/img/svc-auto.jpg",
    deliverables: ["servicesPage.auto.d1", "servicesPage.auto.d2", "servicesPage.auto.d3", "servicesPage.auto.d4"],
    lead: "svc.auto.lead", body: ["svc.auto.p1", "svc.auto.p2"], who: "svc.auto.who", price: "svc.auto.price" },
  { id: "ai", legend: "I", hotkey: "i", title: "keys.ai.title", line: "keys.ai.line", img: "/img/svc-ai.jpg",
    deliverables: ["servicesPage.ai.d1", "servicesPage.ai.d2", "servicesPage.ai.d3", "servicesPage.ai.d4"],
    lead: "svc.ai.lead", body: ["svc.ai.p1", "svc.ai.p2"], who: "svc.ai.who", price: "svc.ai.price" },
  { id: "ads", legend: "⇧", hotkey: "Shift", title: "keys.ads.title", line: "keys.ads.line", img: "/img/svc-ads.jpg",
    deliverables: ["servicesPage.ads.d1", "servicesPage.ads.d2", "servicesPage.ads.d3", "servicesPage.ads.d4"],
    lead: "svc.ads.lead", body: ["svc.ads.p1", "svc.ads.p2"], who: "svc.ads.who", price: "svc.ads.price" },
];

export const FAQ: { q: StringKey; a: StringKey }[] = [
  { q: "servicesPage.faq.1.q", a: "servicesPage.faq.1.a" },
  { q: "servicesPage.faq.2.q", a: "servicesPage.faq.2.a" },
  { q: "servicesPage.faq.3.q", a: "servicesPage.faq.3.a" },
  { q: "servicesPage.faq.4.q", a: "servicesPage.faq.4.a" },
];

export const PROCESS: { n: number; title: StringKey; body: StringKey }[] = [
  { n: 1, title: "process.1.title", body: "process.1.body" },
  { n: 2, title: "process.2.title", body: "process.2.body" },
  { n: 3, title: "process.3.title", body: "process.3.body" },
  { n: 4, title: "process.4.title", body: "process.4.body" },
];
