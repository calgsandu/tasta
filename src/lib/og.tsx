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
              // The shift glyph is missing from the embedded font; draw it instead.
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                <path d="M12 3 L20 11 H16 V20 H8 V11 H4 Z" stroke={PAPER} strokeWidth="2" strokeLinejoin="round" />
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
