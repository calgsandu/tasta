import type { StaticImageData } from "next/image";

import type { StringKey } from "@/lib/strings";

import svcAuto from "../../public/img/svc-auto.jpg";
import svcWeb from "../../public/img/svc-web.jpg";

export type ServiceId = "web" | "auto";

export type FaqItem = { q: StringKey; a: StringKey };

export type ProcessStep = { title: StringKey; body: StringKey };

export const PROCESS_STEPS: ProcessStep[] = [
  { title: "process.1.t", body: "process.1.d" },
  { title: "process.2.t", body: "process.2.d" },
  { title: "process.3.t", body: "process.3.d" },
  { title: "process.4.t", body: "process.4.d" },
];

export const SERVICES: {
  id: ServiceId;
  legend: string;
  hotkey: string;
  title: StringKey;
  line: StringKey;
  img: StaticImageData;
  imgAlt: StringKey;
  price: StringKey;
  priceNote: StringKey;
  minPrice: number;
  maxPrice: number;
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
  {
    id: "web",
    legend: "W",
    hotkey: "w",
    title: "keys.web.title",
    line: "keys.web.line",
    img: svcWeb,
    imgAlt: "svc.web.imgAlt",
    price: "svc.web.price",
    priceNote: "svc.web.priceNote",
    minPrice: 350,
    maxPrice: 1500,
    deliverables: ["servicesPage.web.d1", "servicesPage.web.d2", "servicesPage.web.d3", "servicesPage.web.d4"],
    lead: "svc.web.lead",
    seoTitle: "svc.web.seoTitle",
    h1: "svc.web.h1",
    metaDesc: "svc.web.metaDesc",
    serviceType: "Web development",
    body: ["svc.web.p1", "svc.web.p2", "svc.web.p3"],
    who: "svc.web.who",
    faq: [
      { q: "svc.web.faq.price.q", a: "svc.web.faq.price.a" },
      { q: "svc.web.faq.1.q", a: "svc.web.faq.1.a" },
      { q: "svc.web.faq.2.q", a: "svc.web.faq.2.a" },
      { q: "svc.web.faq.3.q", a: "svc.web.faq.3.a" },
      { q: "svc.web.faq.4.q", a: "svc.web.faq.4.a" },
      { q: "svc.web.faq.5.q", a: "svc.web.faq.5.a" },
    ],
  },
  {
    id: "auto",
    legend: "A",
    hotkey: "a",
    title: "keys.auto.title",
    line: "keys.auto.line",
    img: svcAuto,
    imgAlt: "svc.auto.imgAlt",
    price: "svc.auto.price",
    priceNote: "svc.auto.priceNote",
    minPrice: 200,
    maxPrice: 900,
    deliverables: ["servicesPage.auto.d1", "servicesPage.auto.d2", "servicesPage.auto.d3", "servicesPage.auto.d4"],
    lead: "svc.auto.lead",
    seoTitle: "svc.auto.seoTitle",
    h1: "svc.auto.h1",
    metaDesc: "svc.auto.metaDesc",
    serviceType: "Business process automation",
    body: ["svc.auto.p1", "svc.auto.p2", "svc.auto.p3"],
    who: "svc.auto.who",
    faq: [
      { q: "svc.auto.faq.price.q", a: "svc.auto.faq.price.a" },
      { q: "svc.auto.faq.1.q", a: "svc.auto.faq.1.a" },
      { q: "svc.auto.faq.2.q", a: "svc.auto.faq.2.a" },
      { q: "svc.auto.faq.3.q", a: "svc.auto.faq.3.a" },
      { q: "svc.auto.faq.4.q", a: "svc.auto.faq.4.a" },
      { q: "svc.auto.faq.5.q", a: "svc.auto.faq.5.a" },
    ],
  },
];

export const FAQ: FaqItem[] = [
  { q: "servicesPage.faq.2.q", a: "servicesPage.faq.2.a" },
  { q: "servicesPage.faq.1.q", a: "servicesPage.faq.1.a" },
  { q: "servicesPage.faq.5.q", a: "servicesPage.faq.5.a" },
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
