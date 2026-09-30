import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const PAPER = "#F4F0E7";
const INK = "#161412";
const CARET = "#1F3BFF";

async function displayFont() {
  return readFile(join(process.cwd(), "src/app/_og/bricolage-800.ttf"));
}

/** Brand card: paper ground, a keycap with the page's legend, the title beside it. */
export async function ogImage({ title, kicker, legend = "T" }: { title: string; kicker?: string; legend?: string }) {
  const font = await displayFont();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          color: INK,
          padding: 72,
          fontFamily: "Bricolage",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 84,
              height: 84,
              borderRadius: 16,
              background: INK,
              color: PAPER,
              fontSize: 44,
              boxShadow: "0 7px 0 #232019",
            }}
          >
            {/^[A-Za-z0-9]$/.test(legend) ? (
              legend
            ) : (
              // The embedded font has no glyph for it. Same path the site draws, at the cap
              // height of the 44px legend it stands in for.
              <svg width="29" height="29" viewBox="0 0 22 22">
                <path d="M11 0 0 11h6v11h10V11h6z" fill={PAPER} />
              </svg>
            )}
          </div>
          <div style={{ fontSize: 38, letterSpacing: "-0.03em" }}>tasta</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: title.length > 26 ? 92 : 124, lineHeight: 1, letterSpacing: "-0.04em", maxWidth: 1010 }}>
            {title}
          </div>
          {kicker ? (
            <div style={{ marginTop: 22, fontSize: 34, lineHeight: 1.25, color: "#6F6A62", maxWidth: 900 }}>
              {kicker.length > 96 ? `${kicker.slice(0, 95)}…` : kicker}
            </div>
          ) : null}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 30, fontSize: 28 }}>
            <span>{SITE.domain}</span>
            <span style={{ width: 4, height: 28, background: CARET }} />
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Bricolage", data: font, style: "normal", weight: 800 }] }
  );
}

/**
 * The mark from icon.svg as a full-bleed PNG: iOS rounds its own corners and paints transparent
 * ones black, and Google wants a raster logo for the organization, so neither gets the SVG.
 */
export function markImage(size: number) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: INK }}>
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
          <rect x="20" y="20" width="60" height="60" rx="10" stroke={PAPER} strokeWidth="3.2" />
          <path
            d="M5 8 L20 22 M95 8 L80 22 M5 92 L20 78 M95 92 L80 78"
            stroke={PAPER}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path d="M36 34 H64 V42 H54 V66 H46 V42 H36 Z" fill={PAPER} />
        </svg>
      </div>
    ),
    { width: size, height: size }
  );
}
