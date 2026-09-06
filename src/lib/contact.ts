import { z } from "zod";

export const contactSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  // Honeypot: humans never fill it; bots do. Route fakes success.
  website: z.string().max(500).optional(),
  // Epoch ms when the widget rendered; route rejects sub-human fill times.
  ts: z.number().int().nonnegative().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
