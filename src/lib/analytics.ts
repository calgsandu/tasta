type Umami = { track: (event: string, data?: Record<string, unknown>) => void };

/** Fires an Umami event when analytics is configured; a no-op otherwise. */
export function track(event: string, data?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const umami = (window as unknown as { umami?: Umami }).umami;
  try {
    umami?.track(event, data);
  } catch {}
}
