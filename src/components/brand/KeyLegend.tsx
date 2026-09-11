import type { CSSProperties } from "react";

/**
 * A key legend. Letters are set in the display face like any other text; the keyboard symbols
 * are drawn.
 *
 * Neither webfont carries a glyph for ⇧ ↵ ⌫ ⌘ → ↗, so a bare character is handed to whatever
 * face the OS reaches for next. Measured against Bricolage at 84px, where W A I stand 55px
 * tall, that fallback gives ⇧ 66, ⌘ 63 and ⌫ 60 — and picks a different face on every system,
 * which is why the keycaps never matched the letters beside them and looked different again on
 * a phone. U+2197 is worse still: it is an emoji codepoint and the only one of the six that
 * Apple Color Emoji carries, so on iOS it arrived in colour.
 *
 * Each path is authored so its ink, stroke included, exactly fills its viewBox. `1cap` then
 * sizes it to the cap height of whatever font is in force — 0.66em under Bricolage on a keycap,
 * 0.7275em under Inter Tight in a sentence. The letter-shaped symbols sit on the baseline where
 * a capital sits; the arrows ride at the middle of the letters they run alongside.
 */
type Glyph = { vb: string; d: string; stroke?: number; h: number; y: number; name?: string };

const GLYPHS: Record<string, Glyph> = {
  "⇧": { vb: "0 0 22 22", d: "M11 0 0 11h6v11h10V11h6z", h: 1, y: 0, name: "Shift" },
  "↵": { vb: "0 0 22 22", d: "M20 2V15H2M7 10 2 15l5 5", stroke: 4, h: 1, y: 0, name: "Enter" },
  "⌫": { vb: "0 0 30 22", d: "M9 1.5H28.5V20.5H9L1.5 11ZM14 7l9 8M23 7l-9 8", stroke: 3, h: 1, y: 0, name: "Backspace" },
  "⌘": {
    vb: "0 0 22 22",
    d: "M7.5 7.5H14.5V14.5H7.5ZM7.5 7.5V4.5A3 3 0 1 0 4.5 7.5ZM14.5 7.5V4.5A3 3 0 1 1 17.5 7.5ZM7.5 14.5V17.5A3 3 0 1 1 4.5 14.5ZM14.5 14.5V17.5A3 3 0 1 0 17.5 14.5Z",
    stroke: 2.4, h: 1, y: 0, name: "Command",
  },
  "→": { vb: "0 0 22 12", d: "M1.25 6H20.75M16 2.4 20.75 6 16 9.6", stroke: 2.5, h: 0.5, y: 0.25 },
  "↗": { vb: "0 0 18 18", d: "M1.25 16.75 16.75 1.25M10.5 1.25H16.75V7.5", stroke: 2.5, h: 0.72, y: 0.14 },
};

export function KeyLegend({ ch }: { ch: string }) {
  const g = GLYPHS[ch];
  if (!g) return <>{ch}</>;
  const stroked = g.stroke !== undefined;
  return (
    <svg
      className="key-glyph"
      viewBox={g.vb}
      style={{ "--gh": g.h, "--gy": g.y } as CSSProperties}
      fill={stroked ? "none" : "currentColor"}
      stroke={stroked ? "currentColor" : undefined}
      strokeWidth={g.stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...(g.name ? { role: "img", "aria-label": g.name } : { "aria-hidden": true })}
    >
      <path d={g.d} />
    </svg>
  );
}

/**
 * The same glyph as markup, for the two places that build keycaps by hand rather than in JSX.
 * Null for anything that is a perfectly good character already, so those callers keep using
 * textContent and nothing but these constants ever reaches innerHTML.
 */
export function keyLegendHtml(ch: string): string | null {
  const g = GLYPHS[ch];
  if (!g) return null;
  const stroked = g.stroke !== undefined;
  const paint = stroked
    ? `fill="none" stroke="currentColor" stroke-width="${g.stroke}" stroke-linecap="round" stroke-linejoin="round"`
    : `fill="currentColor"`;
  return `<svg class="key-glyph" viewBox="${g.vb}" style="--gh:${g.h};--gy:${g.y}" ${paint} aria-hidden="true"><path d="${g.d}"/></svg>`;
}
