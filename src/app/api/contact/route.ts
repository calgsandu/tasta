import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { contactSchema, escapeHtml, type ContactInput } from "@/lib/contact";
import { SITE } from "@/lib/site";
import { deliverContactToCrm } from "@/lib/crm-ingestion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const MIN_FILL_TIME_MS = 1500;

// ponytail: in-memory per-instance limiter; move to KV if it ever runs on many instances.
const bucket = new Map<string, { count: number; resetAt: number }>();

function clientKey(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return req.headers.get("x-real-ip") ?? "anon";
}

function rateLimited(key: string): boolean {
  const now = Date.now();
  const entry = bucket.get(key);
  if (!entry || entry.resetAt < now) {
    bucket.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) return true;
  entry.count += 1;
  return false;
}

const BUDGET_LABELS: Record<ContactInput["budget"], string> = {
  s: "sub 500 €",
  m: "500 - 1.000 €",
  l: "peste 1.000 €",
  na: "nedecis",
};

function env(name: string): string | undefined {
  const v = process.env[name]?.trim();
  return v ? v.replace(/^["']|["']$/g, "").trim() : undefined;
}

function emailShell(inner: string): string {
  return `<!doctype html>
<html lang="ro">
<body style="margin:0;background:#f4f0e7;color:#161412;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;line-height:1.6;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f0e7;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #ddd7ca;">
        ${inner}
        <tr><td style="padding:18px 28px;border-top:1px solid #ddd7ca;font-size:13px;color:#6f6a62;">${SITE.domain}</td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function buildLeadEmail(input: ContactInput, ip: string) {
  const safeName = escapeHtml(input.name);
  const safeEmail = escapeHtml(input.email);
  const safeMessage = escapeHtml(input.message).replace(/\n/g, "<br />");
  const budget = BUDGET_LABELS[input.budget];
  const subject = `[Tasta] Lead nou — ${input.name} (${budget})`;
  const html = emailShell(`
        <tr><td style="padding:26px 28px 18px;">
          <h1 style="margin:0;font-size:22px;font-weight:700;color:#161412;">${safeName}</h1>
          <div style="margin-top:4px;font-size:14px;color:#6f6a62;">${safeEmail} · buget: ${budget}</div>
        </td></tr>
        <tr><td style="padding:0 28px 26px;">
          <div style="padding:18px 20px;background:#f4f0e7;border-radius:12px;font-size:15px;color:#161412;">${safeMessage}</div>
          <div style="margin-top:14px;font-size:12px;color:#6f6a62;">IP: ${escapeHtml(ip)}</div>
        </td></tr>`);
  const text = [`Lead nou — ${input.name}`, `Email: ${input.email}`, `Buget: ${budget}`, "", input.message, "", `IP: ${ip}`].join("\n");
  return { subject, html, text };
}

function buildConfirmationEmail(input: ContactInput) {
  const safeName = escapeHtml(input.name);
  const subject = "Mesaj primit · Tasta";
  const html = emailShell(`
        <tr><td style="padding:26px 28px 26px;">
          <h1 style="margin:0;font-size:22px;font-weight:700;color:#161412;">Salut, ${safeName}.</h1>
          <p style="margin:14px 0 0;font-size:15px;color:#6f6a62;">Mesajul tău a ajuns la noi. Răspundem în aceeași zi lucrătoare.</p>
          <p style="margin:14px 0 0;font-size:13px;color:#6f6a62;">Mesaj automat. Dacă vrei să adaugi ceva, scrie-ne la <a href="mailto:${SITE.email}" style="color:#1f3bff;">${SITE.email}</a>.</p>
        </td></tr>`);
  const text = [`Salut, ${input.name}.`, "", "Mesajul tău a ajuns la noi. Răspundem în aceeași zi lucrătoare.", `Dacă vrei să adaugi ceva, scrie-ne la ${SITE.email}.`].join("\n");
  return { subject, html, text };
}

export async function POST(req: NextRequest) {
  const apiKey = env("RESEND_API_KEY");
  const fromEmail = env("CONTACT_FROM_EMAIL");
  const toEmail = env("CONTACT_TO_EMAIL") ?? SITE.email;

  if (!apiKey || !fromEmail) {
    console.error("[contact] missing RESEND_API_KEY or CONTACT_FROM_EMAIL");
    return NextResponse.json({ ok: false, error: "server_misconfigured" }, { status: 500 });
  }

  const ip = clientKey(req);
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid_input" }, { status: 400 });
  const data = parsed.data;

  if (data.website) return NextResponse.json({ ok: true });
  if (typeof data.ts === "number" && Date.now() - data.ts < MIN_FILL_TIME_MS) {
    return NextResponse.json({ ok: true });
  }

  const resend = new Resend(apiKey);
  const lead = buildLeadEmail(data, ip);
  const leadResult = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: data.email,
    subject: lead.subject,
    html: lead.html,
    text: lead.text,
  });
  if (leadResult.error) {
    console.error("[contact] lead send failed", leadResult.error);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  await deliverContactToCrm(data);

  const confirmation = buildConfirmationEmail(data);
  const confirmationResult = await resend.emails.send({
    from: fromEmail,
    to: [data.email],
    replyTo: toEmail,
    subject: confirmation.subject,
    html: confirmation.html,
    text: confirmation.text,
  });
  if (confirmationResult.error) console.error("[contact] confirmation send failed", confirmationResult.error);

  return NextResponse.json({ ok: true });
}
