@AGENTS.md

# Tasta — project notes for Claude

Rebrand of Codelix (2026-09-06). Digital studio site, "keycap on paper" direction: everything is a key, every interaction is a keypress. RO default, EN secondary. Domain `tasta.dev` (`tasta.md` → 308 via `next.config.ts` host redirect). Spec: [docs/superpowers/specs/2026-09-06-tasta-rebrand-design.md](docs/superpowers/specs/2026-09-06-tasta-rebrand-design.md).

## Stack

Next.js 16 App Router, React 19, TypeScript strict, Tailwind v4 (`@tailwindcss/postcss`), GSAP + ScrollTrigger (`@gsap/react`), Lenis, three.js (vanilla, component owns renderer), Resend + zod, pnpm 10.

## Design system ([src/app/globals.css](src/app/globals.css))

Tokens: `--paper #F4F0E7`, `--ink #161412`, `--caret #1F3BFF` (the ONLY accent: caret, pressed/active, Enter, focus, selection — never decorative). `.chapter-ink` flips `--bg/--fg` for dark chapters. Fonts: Bricolage Grotesque (`--font-bricolage`, display) + Inter Tight (`--font-inter`, body) + Patrick Hand (`--font-hand`, utility `font-hand`) for pencil notes only — today that is the one line pointing at the hero key. No mono, no eyebrows, no uppercase micro-labels.

Key classes: `.key` (CSS keycap: `--key-travel`, `.is-pressed`, variants `--paper/--caret/--wide`), `.btn-key` (+`--enter`, `--paper`), `.btn-text`, `.caret`, `.t-display`, `.t-lead`, `.page-pad`, `.hairline`, `.field-*`, `.cursor-key`, `.legal-prose`.

**Custom classes live in `@layer components`** so Tailwind utilities (e.g. `md:hidden`) still win. Don't add unlayered component CSS.

## Gotchas

- No `template.tsx`: with two root layouts (`(ro)` / `(en)/en`) Next remounts the wrapper and a GSAP opacity tween leaves it at 0. Page transitions = none; preloader covers first paint.
- Preloader is DOM-only (no React state), skips when `document.hidden`, and force-completes after 3s — throttled tabs starve rAF.
- Sound: `src/lib/thock.ts` plays `public/sfx/key-1.mp3` (WebAudio synth as fallback). **On by default**; `<html data-sound="off">` silences it and the choice persists in `localStorage`. Nothing plays before the first pointer/key gesture — creating an AudioContext earlier only earns a browser warning, so the preloader is silent on a cold load. `SoundToggle` uses `useSyncExternalStore` (server snapshot = on).
- `KeycapScene`: `renderer.setSize(w, h)` must update canvas style, otherwise the canvas overflows its host. Renders only while intersecting. Any keydown outside inputs presses the key (auto-repeat ignored), and so does a click **on the key**: the hit area is a disc projected from the rig each frame (and once in `resize()`, since a press can beat the first frame in a backgrounded tab), not a raycast — the key tilts toward the pointer, so exact mesh hits flicker at its edges. Hovering it grows the `.cursor-key` cursor.
- The click listener is on `window`, not the canvas host: the hero copy wrapper (`relative z-10`, full height) sits above the canvas, so the host never receives pointer events. Same reason the hover cursor is set on `document.body`.
- A press is not a dip: GSAP takes it down in 50ms and back on `elastic.out`, two blue rings ripple out across the paper (six pooled ring meshes, cycled), an additive copy of the legend flashes like a board's backlight, the camera dips and springs back, and 14–22 mini keycaps (two `InstancedMesh`es sharing the cap geometry, ink + caret blue) burst out from under the cap's edge, tumble, bounce on the paper, settle, and sink back in after ~1.7s. Physics is plain arrays in `stepMinis(dt)` inside the ticker; nothing runs while the scene is off-screen. `doPress` fires `tasta:press`; the only listener today fades the pencil note.
- The legend and its press flash are decals on the cap's flat top: `polygonOffset` holds them clear, not a gap, and the camera's near/far are 1/60 rather than 0.1/50. With the camera as far back as it now sits, a gap small enough to be invisible is smaller than a 0.1/50 depth buffer can resolve there, and the T disappears.
- **Do not try to dish the top.** `RoundedBoxGeometry` maps every vertex of its subdivided cube onto the rounded shell, which collapses the whole interior of the top face onto the rim: the face renders flat and correct but has no vertices left in the middle to push down. Laying a separate dished sheet over it was tried on 2026-09-10 and reverted — the sheet's square corners poke past the cap's rounded ones and leave a step on the silhouette, and sinking it instead buries the legend inside the cap. A real dish needs a different cap geometry (lathe or custom), not a patch.
- The canvas is **full-bleed at every width** (`absolute inset-0 pointer-events-none`), so a burst is never cut off by the edge of a layout column. The key is put where the old column held it — 72% across on a desktop, 28% down on a phone — with `camera.setViewOffset`, which slides the frustum instead of moving anything in the scene, so `project()` (and the hit disc) follow for free. Camera distance still follows the old box (56% column / 44vh band) rescaled by `h / boxH`, because pixel size goes with the canvas height and the canvas grew.
- `resize()` publishes the key's projected centre and radius on the hero `<section>` as `--key-x/--key-y/--key-r` (section-relative px). The radius probe is offset in **world** space, not through `group.matrixWorld` — the cap tilts toward the pointer, and a rotated probe would shrink both the click disc and the note's anchor as the mouse moves. `Hero` anchors the pencil note ("apasă tasta" + hand-drawn arrow) to those vars, at the same offset (-0.40r, -0.66r from the cap's centre) at every width. **What is anchored is the arrow's TIP, not the note.** The svg's viewBox is trimmed to end at the tip and the svg is the last and tallest child of the flex row, so the block's bottom-right corner is the tip and `translate(-100%, -100%)` lands it on the target. Anchoring the block instead pushes the tip off by half the width of the words, which is how it ended up pointing at blank paper. Never position the note with fixed offsets — the key's screen position depends on the viewport. The arrowhead's two barbs sit 26° either side of the curve's end tangent; drawn off that angle they read as two loose strokes rather than a head. A 0×0 host (hidden pane) skips the resize instead of publishing NaN.
- `Keys` uses CSS `position: sticky` + a ScrollTrigger index, not GSAP pin — no transform on route wrappers needed.
- Screenshots from an occluded/hidden browser tab show GSAP time-based tweens stalled (rAF = 0). Scroll-scrubbed ones still work. Verify with a fronted tab.
- Imagery: Higgsfield `nano_banana_pro` stills (paper/ink prompts) in `public/img`, ≤2000px JPEG via `sips`; Kling 3.0 loops in `public/video` compressed with ffmpeg (h264 crf 27, no audio).

## Interaction layer (2026-09-06 round 2)

- `experience/Shortcuts.tsx`: global keys W/A/I/⇧ (services; on home dispatches `tasta:key`), 1-4 (process `#pas-n`), Enter (contact), Esc (home / close), `?` overlay, typing `tasta` → `KeyRain`. Desktop HUD bottom-right. Ignored while an input or the on-screen keyboard (`<html data-kb-focus="1">`) has focus.
- `experience/PageCurtain.tsx` + `TransitionLink`: ink curtain navigation via `go(href)`; same-page hashes scroll through Lenis (`scrollToTarget` in SmoothScroll). No template.tsx.
- `home/Work.tsx`: live projects as browser+phone mockups (`public/img/work/*`, screenshots cropped to the top 640px so cookie banners are out of frame; nadin uses `/catalog`). Desktop = sticky horizontal strip driven by ScrollTrigger.
- `home/Keyboard.tsx`: on-screen keyboard mirrors physical keys while ≥55% visible; you type an EMAIL, Enter posts it to `/api/contact` (email-only lead; no form, no budget). `/contact` = one input + Enter (`contact-client.ts` shared).
- `/proiecte` (`/en/projects`) replaced `/proces`: 4 projects from `lib/projects.ts` (cinstit, blghub, nadin, poseidon); stack logos via `simple-icons` in `lib/stack.ts`. Hotkeys 1-4 jump to them. Work strip height is computed from the track width (no dead scroll). Home keeps the 4-step teaser without a page.
- Real numbers: under 1 year, 4 live projects. Don't inflate.
- **No pricing anywhere.** The owner is still deciding; every price, budget and cost line was removed on 2026-09-07 (service `price` field, the price FAQ, the contact copy). Don't reintroduce figures without being asked.
- Ads key legend is ⇧ (real laptop key), hotkey Shift.
- Imagery direction round 2: paper-craft dioramas (cream card + black card + one blue element). Keycap appears only as the logo/hero. Videos: `auto.mp4`, `ai.mp4`, `studio.mp4`.

## SEO surface (2026-09-06 round 4)

- Detail pages: `/{proiecte,servicii}/[slug]` and `/en/{projects,services}/[slug]`, statically generated from `lib/projects.ts` / `lib/services.ts`, each with its own metadata, hreflang pair and JSON-LD (CreativeWork / Service). `detailPath(key, slug, locale)` in `lib/routes.ts` builds every link; `sitemap.ts` appends them (18 URLs).
- OG images are generated per page by `lib/og.tsx` (`next/og` + `src/app/_og/bricolage-800.ttf`), including one per project and per service. No static opengraph-image files.
- Contact is one real `<input type="email">` inside `home/Keyboard.tsx` (autofill + screen readers); the on-screen keys mirror it and a hidden mirror span sizes the field so the fake caret sits after the text. `/contact` renders the same component with `tall`.
- `/api/contact` without Resend keys: logs the lead and returns ok in development, 500 in production.
- Conversion events go through `lib/analytics.ts` (Umami, no-op when unconfigured): `lead_started`, `lead_submitted`, `lead_sent`, `lead_invalid`, `lead_error`.
- `lib/testimonials.ts` is deliberately empty. Real client quotes only; the section hides itself while the array is empty.
- The hero keycap is the three.js scene at **every** width (`next/dynamic`, `ssr: false`); on a phone it sits above the copy, on a desktop beside it, and `resize()` backs the camera off less when the host is the full width of the screen. This is deliberate: the key is the brand, so a phone gets the real one, not a picture of it. The cost is that mobile now carries three.js too — the production build measured 326 KB of JS on mobile against 448 KB on desktop while mobile still had `hero-key.jpg`. GSAP + ScrollTrigger + Lenis are the next lever if that ever needs to drop. `public/img/hero-key.jpg` is now unreferenced.
- 404s: centred, the code itself rendered as three keycaps. `components/chrome/NotFound.tsx` takes `lang` as a prop (never the i18n context) because `global-not-found.tsx` renders with no provider. Per-locale `not-found.tsx` sits at each root group and at every dynamic segment; `[...slug]/page.tsx` catch-alls in both groups make unmatched paths resolve to the right language. With two root layouts the not-found body streams in and hydrates rather than arriving in the first HTML; status is a correct 404 and the page is noindex, so this only affects the first paint.
- FAQ (`components/services/FAQ.tsx`) is full-width: sticky title column on the left, numbered keycaps on each question. While it is ≥50% on screen it sets `<html data-faq-focus="1">` and claims the digit keys (Shortcuts stands down), plus ↑/↓ to walk the list. One open at a time, height tween.
- `error.tsx` in both root groups renders `components/chrome/ErrorScreen.tsx`.
- English legal pages live at `/en/privacy` and `/en/terms`; `privacy`/`terms` now have `en` paths in the route catalog, so hreflang and the footer follow the locale.
- Project detail pages carry a `screens` gallery (`components/projects/ProjectScreens.tsx`): real captures of catalogs, product pages, tournament pages and blogs from each live site, in browser frames with captions. Admin panels are behind logins, so they are described in copy rather than shown. Re-capture with the Playwright script pattern used in `public/img/work`: render at 2000x1250 (or 2240x1400 when the point is to see more of a list), downscale to 1600x1000, dismiss the cookie banner first. Verifying them on `/proiecte/[slug]` with a **full-page** Playwright screenshot lies — Lenis scrolls by transform, so the stitched image can show the previous bitmap; read the pixels instead (`drawImage` the `<img>` into a canvas and sample it). **Replacing a capture in place does not reach a browser that already loaded it** — `/_next/image` keeps its ETag when only the source bytes change, so the browser revalidates, gets a 304 and repaints the old picture (dev cleared, server restarted, still stale). Give a re-shot capture a new filename; that is why `cinstit-flappy`, `cinstit-grid-categorii`, `blghub-clasament-md` and `nadin-marca` are not called what they used to be.
- The client is called `cinstit`, not `e-cinstit`.
- Launch checklist that needs the user's accounts: [docs/lansare.md](docs/lansare.md).

## Routing / infra (ported from Codelix, visuals zero)

`src/lib/routes.ts` = typed localized paths + metadata copy + sitemap data. `metadata.ts`, `structured-data.ts` (Organization + 4 Services + FAQ), `sitemap.ts`, `robots.ts`, `/llms.txt`. `/api/contact`: email-only lead (zod `{email, website?, ts?}`), Resend lead + confirmation, honeypot, 1.5s time gate, in-memory rate limit, best-effort CRM HMAC dual-write (fills name/message/budget for the CRM contract) (`CRM_INGESTION_URL/SECRET`). Env in `.env.example`. Umami via `NEXT_PUBLIC_UMAMI_WEBSITE_ID`.

Dev: `pnpm dev --port 3444` (launch.json `tasta-dev`).
