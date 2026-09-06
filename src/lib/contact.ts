import { z } from "zod";

export const BUDGETS = ["s", "m", "l", "na"] as const;
export type Budget = (typeof BUDGETS)[number];

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().toLowerCase().email().max(254),
  message: z.string().trim().min(1).max(5000),
  budget: z.enum(BUDGETS),
  // Honeypot: humans never fill it; bots do. Route fakes success.
  website: z.string().max(500).optional(),
  // Epoch ms when the form rendered; route rejects sub-human fill times.
  ts: z.number().int().nonnegative().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
