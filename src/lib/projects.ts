import type { StringKey } from "@/lib/strings";

export const PROJECTS: { id: string; name: string; url: string; blurb: StringKey; desktop: string; mobile: string }[] = [
  { id: "cinstit", name: "e-cinstit", url: "https://cinstit.md", blurb: "work.cinstit", desktop: "/img/work/cinstit-desktop.jpg", mobile: "/img/work/cinstit-mobile.jpg" },
  { id: "blghub", name: "blghub", url: "https://blghub.md", blurb: "work.blghub", desktop: "/img/work/blghub-desktop.jpg", mobile: "/img/work/blghub-mobile.jpg" },
  { id: "nadin", name: "Nadin Auto", url: "https://nadin-auto.vercel.app", blurb: "work.nadin", desktop: "/img/work/nadin-desktop.jpg", mobile: "/img/work/nadin-mobile.jpg" },
  { id: "poseidon", name: "Poseidon Baits", url: "https://poseidonbaits.vercel.app", blurb: "work.poseidon", desktop: "/img/work/poseidon-desktop.jpg", mobile: "/img/work/poseidon-mobile.jpg" },
];
