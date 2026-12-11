import type { StaticImageData } from "next/image";

import type { StringKey } from "@/lib/strings";
import type { ServiceId } from "@/lib/services";
import type { StackId } from "@/lib/stack";

import blghubBlog from "../../public/img/work/blghub-blog.jpg";
import blghubBracket from "../../public/img/work/blghub-bracket.jpg";
import blghubClasamentMd from "../../public/img/work/blghub-clasament-md.jpg";
import blghubDesktop from "../../public/img/work/blghub-desktop.jpg";
import blghubMobile from "../../public/img/work/blghub-mobile.jpg";
import blghubTurnee from "../../public/img/work/blghub-turnee.jpg";
import cinstitCategorie from "../../public/img/work/cinstit-categorie.jpg";
import cinstitDesktop from "../../public/img/work/cinstit-desktop.jpg";
import cinstitFlappy from "../../public/img/work/cinstit-flappy.jpg";
import cinstitGridCategorii from "../../public/img/work/cinstit-grid-categorii.jpg";
import cinstitMobile from "../../public/img/work/cinstit-mobile.jpg";
import cinstitProdus from "../../public/img/work/cinstit-produs.jpg";
import nadinCifre from "../../public/img/work/nadin-cifre.jpg";
import nadinDesktop from "../../public/img/work/nadin-desktop.jpg";
import nadinMarca from "../../public/img/work/nadin-marca.jpg";
import nadinMobile from "../../public/img/work/nadin-mobile.jpg";
import nadinPiesa from "../../public/img/work/nadin-piesa.jpg";
import poseidonCos from "../../public/img/work/poseidon-cos.jpg";
import poseidonDesktop from "../../public/img/work/poseidon-desktop.jpg";
import poseidonMagazin from "../../public/img/work/poseidon-magazin.jpg";
import poseidonMobile from "../../public/img/work/poseidon-mobile.jpg";
import poseidonProdus from "../../public/img/work/poseidon-produs.jpg";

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
  story: StringKey[];
  seoTitle: StringKey;
  metaDesc: StringKey;
  bullets: StringKey[];
  desktop?: StaticImageData;
  mobile?: StaticImageData;
  screens?: { src: StaticImageData; caption: StringKey }[];
};

export const PROJECTS: Project[] = [
  {
    id: "cinstit", name: "cinstit", url: "https://cinstit.md", year: "2026", services: ["web", "auto"],
    stack: ["nextjs", "neon", "applepay", "cloudinary", "coolify"],
    kind: "proj.cinstit.kind", blurb: "work.cinstit", summary: "proj.cinstit.summary",
    story: ["proj.cinstit.context", "proj.cinstit.arch", "proj.cinstit.outcome"],
    seoTitle: "proj.cinstit.seoTitle", metaDesc: "proj.cinstit.metaDesc",
    bullets: ["proj.cinstit.b1", "proj.cinstit.b2", "proj.cinstit.b3", "proj.cinstit.b4"],
    desktop: cinstitDesktop, mobile: cinstitMobile,
    screens: [
      { src: cinstitGridCategorii, caption: "screen.cinstit.categorii" },
      { src: cinstitFlappy, caption: "screen.cinstit.joc" },
      { src: cinstitProdus, caption: "screen.cinstit.produs" },
      { src: cinstitCategorie, caption: "screen.cinstit.categorie" },
    ],
  },
  {
    id: "blghub", name: "blghub", url: "https://blghub.md", year: "2026", services: ["web", "auto"],
    stack: ["nextjs", "neon", "discord", "faceit", "cloudflare"],
    kind: "proj.blghub.kind", blurb: "work.blghub", summary: "proj.blghub.summary",
    story: ["proj.blghub.context", "proj.blghub.arch", "proj.blghub.outcome"],
    seoTitle: "proj.blghub.seoTitle", metaDesc: "proj.blghub.metaDesc",
    bullets: ["proj.blghub.b1", "proj.blghub.b2", "proj.blghub.b3", "proj.blghub.b4"],
    desktop: blghubDesktop, mobile: blghubMobile,
    screens: [
      { src: blghubTurnee, caption: "screen.blghub.turnee" },
      { src: blghubBracket, caption: "screen.blghub.bracket" },
      { src: blghubBlog, caption: "screen.blghub.blog" },
      { src: blghubClasamentMd, caption: "screen.blghub.clasament" },
    ],
  },
  {
    id: "nadin", name: "Nadin Auto", url: "https://nadin-auto.vercel.app/catalog", year: "2026", services: ["web", "auto"],
    stack: ["nextjs", "neon", "postgresql", "vercel"],
    kind: "proj.nadin.kind", blurb: "work.nadin", summary: "proj.nadin.summary",
    story: ["proj.nadin.context", "proj.nadin.arch", "proj.nadin.outcome"],
    seoTitle: "proj.nadin.seoTitle", metaDesc: "proj.nadin.metaDesc",
    bullets: ["proj.nadin.b1", "proj.nadin.b2", "proj.nadin.b3", "proj.nadin.b4"],
    desktop: nadinDesktop, mobile: nadinMobile,
    screens: [
      { src: nadinMarca, caption: "screen.nadin.marci" },
      { src: nadinPiesa, caption: "screen.nadin.piesa" },
      { src: nadinCifre, caption: "screen.nadin.cifre" },
    ],
  },
  {
    id: "poseidon", name: "Poseidon Baits", url: "https://poseidonbaits.vercel.app", year: "2026", services: ["web"],
    stack: ["nextjs", "neon", "cloudinary", "vercel"],
    kind: "proj.poseidon.kind", blurb: "work.poseidon", summary: "proj.poseidon.summary",
    story: ["proj.poseidon.context", "proj.poseidon.arch", "proj.poseidon.outcome"],
    seoTitle: "proj.poseidon.seoTitle", metaDesc: "proj.poseidon.metaDesc",
    bullets: ["proj.poseidon.b1", "proj.poseidon.b2", "proj.poseidon.b3", "proj.poseidon.b4"],
    desktop: poseidonDesktop, mobile: poseidonMobile,
    screens: [
      { src: poseidonMagazin, caption: "screen.poseidon.magazin" },
      { src: poseidonProdus, caption: "screen.poseidon.produs" },
      { src: poseidonCos, caption: "screen.poseidon.cos" },
    ],
  },
];
