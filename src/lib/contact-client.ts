import { EMAIL_RE } from "@/lib/contact";

export type SendResult = "sent" | "invalid" | "error";

/** Posts an email lead. Shared by the home keyboard and the contact page. */
export async function sendEmailLead(email: string, renderedAt: number): Promise<SendResult> {
  const value = email.trim().toLowerCase();
  if (!EMAIL_RE.test(value)) return "invalid";
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: value, ts: renderedAt }),
    });
    const body = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    return res.ok && body?.ok ? "sent" : "error";
  } catch {
    return "error";
  }
}
