import { siApplepay, siCloudflare, siCloudinary, siCoolify, siDiscord, siFaceit, siNeon, siNextdotjs, siPostgresql, siResend, siVercel } from "simple-icons";

export const STACK = {
  nextjs: { name: "Next.js", path: siNextdotjs.path },
  neon: { name: "Neon", path: siNeon.path },
  postgresql: { name: "Postgres", path: siPostgresql.path },
  cloudinary: { name: "Cloudinary", path: siCloudinary.path },
  vercel: { name: "Vercel", path: siVercel.path },
  cloudflare: { name: "Cloudflare", path: siCloudflare.path },
  discord: { name: "Discord", path: siDiscord.path },
  faceit: { name: "FACEIT", path: siFaceit.path },
  coolify: { name: "Coolify", path: siCoolify.path },
  resend: { name: "Resend", path: siResend.path },
  applepay: { name: "Apple Pay", path: siApplepay.path },
} as const;

export type StackId = keyof typeof STACK;
