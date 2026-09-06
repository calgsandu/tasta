import { createHash, createHmac } from "node:crypto";
import type { ContactInput } from "./contact";
import { SITE } from "./site";

function env(name: string) {
  return process.env[name]?.trim().replace(/^["']|["']$/g, "").trim();
}

export async function deliverContactToCrm(input: ContactInput) {
  const url = env("CRM_INGESTION_URL");
  const secret = env("CRM_INGESTION_SECRET");
  if (!url || !secret) return { delivered: false as const, reason: "not_configured" as const };
  // ponytail: the CRM ingest contract still expects name/message/budget; email-only leads fill them in.
  const body = JSON.stringify({
    name: input.email,
    email: input.email,
    message: "Lead din tasta.dev: cere să fie contactat.",
    budget: "na",
    source: SITE.domain,
  });
  const timestamp = String(Date.now());
  const signature = createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
  const idempotencyKey = createHash("sha256")
    .update(`${input.email}|${input.ts ?? ""}`)
    .digest("hex");
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-codelix-timestamp": timestamp,
        "x-codelix-signature": signature,
        "x-idempotency-key": idempotencyKey,
      },
      body,
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) throw new Error(`CRM responded ${response.status}`);
    return { delivered: true as const };
  } catch (error) {
    console.error("[contact] CRM delivery failed", error instanceof Error ? error.message : "unknown_error");
    return { delivered: false as const, reason: "delivery_failed" as const };
  }
}
