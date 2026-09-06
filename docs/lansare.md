# Lansare — ce mai trebuie făcut manual

Codul e gata. Astea cer conturile tale, nu se pot face din repo.

## 1. Domeniu
- Cumpără `tasta.dev` și `tasta.md`.
- `tasta.md` nu are nevoie de configurare separată: `next.config.ts` îl redirecționează 308 către `tasta.dev`. Trebuie doar adăugat ca domeniu în proiectul Vercel.

## 2. Vercel
- Proiect nou din acest repo, framework Next.js, fără setări speciale.
- Adaugă variabilele din `.env.example` (fără cele goale opționale).
- Adaugă ambele domenii.

## 3. Resend
- Verifică domeniul `tasta.dev` în Resend (înregistrări DNS SPF + DKIM).
- Generează cheia și pune-o în `RESEND_API_KEY`.
- Până atunci, în producție formularul răspunde cu eroare, iar local doar scrie lead-ul în consolă.

## 4. Redirecționări de pe vechiul site
Pe `codelixstudio.com`, redirecționează 301:

| De la | Către |
|---|---|
| `/` | `https://tasta.dev` |
| `/servicii` | `https://tasta.dev/servicii` |
| `/proces` | `https://tasta.dev/proiecte` |
| `/contact` | `https://tasta.dev/contact` |
| `/en`, `/en/*` | echivalentul de pe `tasta.dev/en` |

Păstrează domeniul vechi activ cel puțin un an, altfel pierzi tot ce era indexat.

## 5. Search Console
- Adaugă `tasta.dev`, verifică prin DNS.
- Trimite `https://tasta.dev/sitemap.xml` (18 pagini).
- Cere indexare pentru pagina principală, servicii și proiecte.
- Adaugă și `codelixstudio.com` ca să urmărești transferul.

## 6. Analytics
- Cont Umami (sau instanță proprie), pune ID-ul în `NEXT_PUBLIC_UMAMI_WEBSITE_ID`.
- Evenimente deja trimise de site: `lead_started` (a început să scrie), `lead_submitted`, `lead_sent`, `lead_invalid`, `lead_error`. Diferența dintre primele două arată câți renunță.

## 7. Testimoniale
`src/lib/testimonials.ts` e gol intenționat. Cere o frază reală unui client, pune-o acolo (RO + EN) și secțiunea apare singură pe prima pagină. Nu inventa.
