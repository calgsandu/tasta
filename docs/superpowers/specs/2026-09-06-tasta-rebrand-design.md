# Tasta — rebrand de la Codelix — Design Spec

**Aprobat de user pe 2026-09-06.** Direcție aleasă din trei: A · Keycap tactil pe hârtie.

## De ce

Codelix nu mai place și nu apare la căutări. Brand nou: **Tasta** (tasta.dev, tasta.md → 308 la tasta.dev).
Logo: keycap negru cu fațete, legend "T" crem, pe hârtie caldă.

## Concept

**"O tastă. Atât."** Site-ul se comportă ca o tastatură. Fiecare interacțiune = apăsare.
Scroll = tastare. Secțiunile = keystrokes. CTA-ul principal = tasta Enter.

## Sistem vizual

| Token | Valoare | Rol |
|---|---|---|
| `--paper` | `#F4F0E7` | fundal implicit (hârtie caldă, din logo) |
| `--paper-2` | `#EAE5DA` | suprafață ridicată pe paper |
| `--ink` | `#161412` | keycap / text principal / capitole dark |
| `--ink-2` | `#232019` | fațetă keycap, suprafață pe ink |
| `--ink-dim` | `#6F6A62` | text secundar pe paper |
| `--paper-dim` | `#A39D93` | text secundar pe ink |
| `--caret` | `#1F3BFF` | UNICUL accent: caret, pressed/active, Enter, focus, selection |

Accentul nu e decorativ. Nu apare în fundaluri, gradienturi sau puncte de stare.

- Display: **Bricolage Grotesque** (variable, greu, lat). Body: **Inter Tight**. Fără mono, fără eyebrows, fără micro-labels uppercase (reguli din memorie).
- Legend-urile de pe keycaps folosesc fontul display.
- Logo: SVG inline redesenat după imaginea dată (pătrat rotunjit, 4 fațete, T).

## Servicii = 4 taste

`W` Web · `A` Automatizări · `I` AI · `★` Ads. Fiecare e un keycap fizic (CSS 3D + three.js în hero).

## Pagini (RO implicit, EN secundar)

- `/` — preloader → hero keycap 3D → manifest tastat → 4 taste pinned → studio (capitol dark) → proces teaser (chords) → CTA Enter.
- `/servicii` — 4 spread-uri full-bleed, fiecare cu imagine generată + livrabile.
- `/proces` — 4 pași ca scurtături ⌘1…⌘4 care "se execută" pe scroll.
- `/contact` — formular minimal (nume, email, mesaj, buget), butonul = tasta Enter lată.
- Legal RO-only: `/politica-confidentialitate`, `/termeni`. EN: `/en`, `/en/services`, `/en/process`, `/en/contact`.

## Inventar imersiune

1. Preloader: keycap se apasă, T sare, cortina se ridică.
2. Hero three.js: keycap real (geometrie cu fațete), materiale crem/negru, lumină de studio. Pointer = tilt. Click = press + sunet "thock" opt-in (mut implicit, toggle în nav).
3. Titlul se tastează caracter cu caracter cu caret; în capitolul pinned, scroll-ul dictează ritmul.
4. Servicii: 4 keycaps uriașe pinned; scroll-ul le apasă pe rând, fiecare deschide spread-ul.
5. Proces: chord-uri ⌘1…⌘4 care se execută.
6. Contact: Enter lat cu key-travel la submit.
7. Cursor = keycap mic; butoane magnetice; tranziție de pagină = cortină de apăsare.
8. Marquee "tastat": fraze scrise, șterse cu backspace, rescrise.
9. `prefers-reduced-motion` = totul static, fără pin.

## Media (Higgsfield, ~120 credite)

Paletă strictă paper/ink. ~10 stills (nano_banana_pro 2k, 2 cr) + 3-4 loop-uri (kling3_0 pro 5s, 7.5 cr):
hero keycap macro, 4 imagini servicii, OG, studio, proces, 404. Video: press macro (fallback mobil hero), ambient.

## Infrastructură portată din Codelix (fără vizual)

i18n provider (limbă fixată de layout-ul rădăcină per grup de rute), `routes.ts`/`metadata.ts`/`structured-data.ts`/sitemap/robots/llms.txt, `/api/contact` (Resend + CRM HMAC + rate limit + honeypot + time gate), Lenis+GSAP, headers de securitate, Umami env-gated.

## Constrângeri

- Densitate text: hero sub = 1 rând; audit la 390px.
- Fără transform pe wrapper de rută (rupe pin-ul GSAP).
- Imagini ≤1600px JPEG, comprimate cu `sips`.
- Copy scurt, uman, RO-first, fiecare cheie în ambele limbi.
