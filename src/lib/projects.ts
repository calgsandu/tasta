import type { StringKey } from "@/lib/strings";
import type { ServiceId } from "@/lib/services";
import type { StackId } from "@/lib/stack";

export type Project = {
  id: string;
  name: string;
  url?: string;
  year: string;
  services: ServiceId[];
  stack: StackId[];
  kind: StringKey;
  blurb: StringKey;
  summary: StringKey;
  bullets: StringKey[];
  desktop?: string;
  mobile?: string;
  screens?: { src: string; caption: StringKey }[];
};

export const PROJECTS: Project[] = [
  {
    id: "cinstit", name: "cinstit", url: "https://cinstit.md", year: "2026", services: ["web", "auto"],
    stack: ["nextjs", "neon", "applepay", "cloudinary", "coolify"],
    kind: "proj.cinstit.kind", blurb: "work.cinstit", summary: "proj.cinstit.summary",
    bullets: ["proj.cinstit.b1", "proj.cinstit.b2", "proj.cinstit.b3", "proj.cinstit.b4"],
    desktop: "/img/work/cinstit-desktop.jpg", mobile: "/img/work/cinstit-mobile.jpg",
    screens: [
      { src: "/img/work/cinstit-grid-categorii.jpg", caption: "screen.cinstit.categorii" },
      { src: "/img/work/cinstit-flappy.jpg", caption: "screen.cinstit.joc" },
      { src: "/img/work/cinstit-produs.jpg", caption: "screen.cinstit.produs" },
      { src: "/img/work/cinstit-categorie.jpg", caption: "screen.cinstit.categorie" },
    ],
  },
  {
    id: "blghub", name: "blghub", url: "https://blghub.md", year: "2026", services: ["web", "auto"],
    stack: ["nextjs", "neon", "discord", "faceit", "cloudflare"],
    kind: "proj.blghub.kind", blurb: "work.blghub", summary: "proj.blghub.summary",
    bullets: ["proj.blghub.b1", "proj.blghub.b2", "proj.blghub.b3", "proj.blghub.b4"],
    desktop: "/img/work/blghub-desktop.jpg", mobile: "/img/work/blghub-mobile.jpg",
    screens: [
      { src: "/img/work/blghub-turnee.jpg", caption: "screen.blghub.turnee" },
      { src: "/img/work/blghub-bracket.jpg", caption: "screen.blghub.bracket" },
      { src: "/img/work/blghub-blog.jpg", caption: "screen.blghub.blog" },
      { src: "/img/work/blghub-clasament-md.jpg", caption: "screen.blghub.clasament" },
    ],
  },
  {
    id: "nadin", name: "Nadin Auto", url: "https://nadin-auto.vercel.app/catalog", year: "2026", services: ["web", "auto"],
    stack: ["nextjs", "neon", "postgresql", "vercel"],
    kind: "proj.nadin.kind", blurb: "work.nadin", summary: "proj.nadin.summary",
    bullets: ["proj.nadin.b1", "proj.nadin.b2", "proj.nadin.b3", "proj.nadin.b4"],
    desktop: "/img/work/nadin-desktop.jpg", mobile: "/img/work/nadin-mobile.jpg",
    screens: [
      { src: "/img/work/nadin-marca.jpg", caption: "screen.nadin.marci" },
      { src: "/img/work/nadin-piesa.jpg", caption: "screen.nadin.piesa" },
      { src: "/img/work/nadin-cifre.jpg", caption: "screen.nadin.cifre" },
    ],
  },
  {
    id: "poseidon", name: "Poseidon Baits", url: "https://poseidonbaits.vercel.app", year: "2026", services: ["web"],
    stack: ["nextjs", "neon", "cloudinary", "vercel"],
    kind: "proj.poseidon.kind", blurb: "work.poseidon", summary: "proj.poseidon.summary",
    bullets: ["proj.poseidon.b1", "proj.poseidon.b2", "proj.poseidon.b3", "proj.poseidon.b4"],
    desktop: "/img/work/poseidon-desktop.jpg", mobile: "/img/work/poseidon-mobile.jpg",
    screens: [
      { src: "/img/work/poseidon-magazin.jpg", caption: "screen.poseidon.magazin" },
      { src: "/img/work/poseidon-produs.jpg", caption: "screen.poseidon.produs" },
      { src: "/img/work/poseidon-cos.jpg", caption: "screen.poseidon.cos" },
    ],
  },
];
