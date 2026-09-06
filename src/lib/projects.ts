import type { StringKey } from "@/lib/strings";
import type { ServiceId } from "@/lib/services";

export type Project = {
  id: string;
  name: string;
  url?: string;
  year: string;
  services: ServiceId[];
  stack: string[];
  kind: StringKey;
  blurb: StringKey;
  summary: StringKey;
  bullets: StringKey[];
  desktop?: string;
  mobile?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "cinstit", name: "e-cinstit", url: "https://cinstit.md", year: "2026", services: ["web", "auto"],
    stack: ["Next.js", "Neon Postgres", "maib", "Cloudinary", "Coolify"],
    kind: "proj.cinstit.kind", blurb: "work.cinstit", summary: "proj.cinstit.summary",
    bullets: ["proj.cinstit.b1", "proj.cinstit.b2", "proj.cinstit.b3", "proj.cinstit.b4"],
    desktop: "/img/work/cinstit-desktop.jpg", mobile: "/img/work/cinstit-mobile.jpg",
  },
  {
    id: "blghub", name: "blghub", url: "https://blghub.md", year: "2026", services: ["web", "auto"],
    stack: ["Next.js", "Neon Auth", "Discord", "FACEIT", "Cloudflare"],
    kind: "proj.blghub.kind", blurb: "work.blghub", summary: "proj.blghub.summary",
    bullets: ["proj.blghub.b1", "proj.blghub.b2", "proj.blghub.b3", "proj.blghub.b4"],
    desktop: "/img/work/blghub-desktop.jpg", mobile: "/img/work/blghub-mobile.jpg",
  },
  {
    id: "nadin", name: "Nadin Auto", url: "https://nadin-auto.vercel.app/catalog", year: "2026", services: ["web", "auto"],
    stack: ["Next.js", "Neon Postgres", "Neon Auth", "Vercel"],
    kind: "proj.nadin.kind", blurb: "work.nadin", summary: "proj.nadin.summary",
    bullets: ["proj.nadin.b1", "proj.nadin.b2", "proj.nadin.b3", "proj.nadin.b4"],
    desktop: "/img/work/nadin-desktop.jpg", mobile: "/img/work/nadin-mobile.jpg",
  },
  {
    id: "poseidon", name: "Poseidon Baits", url: "https://poseidonbaits.vercel.app", year: "2026", services: ["web"],
    stack: ["Next.js", "Neon Postgres", "Cloudinary", "Vercel"],
    kind: "proj.poseidon.kind", blurb: "work.poseidon", summary: "proj.poseidon.summary",
    bullets: ["proj.poseidon.b1", "proj.poseidon.b2", "proj.poseidon.b3", "proj.poseidon.b4"],
    desktop: "/img/work/poseidon-desktop.jpg", mobile: "/img/work/poseidon-mobile.jpg",
  },
  {
    id: "crm", name: "Tasta CRM", year: "2026", services: ["web", "auto", "ai"],
    stack: ["Next.js", "Postgres", "Resend"],
    kind: "proj.crm.kind", blurb: "proj.crm.summary", summary: "proj.crm.summary",
    bullets: ["proj.crm.b1", "proj.crm.b2", "proj.crm.b3", "proj.crm.b4"],
  },
];
