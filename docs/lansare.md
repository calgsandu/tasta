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
- Trimite `https://tasta.dev/sitemap.xml` (30 de pagini, RO + EN, cu imagini).
- Cere indexare pentru pagina principală, servicii și proiecte.
- Adaugă și `codelixstudio.com` ca să urmărești transferul.
- În „Îmbunătățiri” verifică să apară Breadcrumbs și FAQ fără erori (datele structurate sunt deja pe fiecare pagină). Test rapid: https://search.google.com/test/rich-results.

## 5b. Bing Webmaster Tools (contează pentru ChatGPT și Copilot)
- https://www.bing.com/webmasters → „Import from Google Search Console” (un click, după pasul 5).
- După fiecare deploy care schimbă conținut: `pnpm indexnow`. Anunță Bing, Yandex, Seznam și Naver prin IndexNow că toate URL-urile din sitemap s-au schimbat. Cheia e deja publicată în `public/`.

## 6. Analytics
- Cont Umami (sau instanță proprie), pune ID-ul în `NEXT_PUBLIC_UMAMI_WEBSITE_ID`.
- Evenimente deja trimise de site: `lead_started` (a început să scrie), `lead_submitted`, `lead_sent`, `lead_invalid`, `lead_error`. Diferența dintre primele două arată câți renunță.

## 6b. Prezență în afara site-ului (SEO local + GEO)
Motoarele de căutare și asistenții AI cred ce găsesc confirmat în mai multe locuri. Site-ul spune deja cine e Tasta; asta trebuie să apară identic și în afara lui.
- **Google Business Profile** pentru „Tasta”, categoria „Web designer” / „Serviciu de dezvoltare de site-uri web”, Chișinău, site `https://tasta.dev`. E cea mai mare pârghie pentru „creare site Chișinău” și pentru harta Google. Poți ascunde adresa exactă dacă nu primești clienți la birou.
- **LinkedIn** (pagină de companie „Tasta”, cu „formerly Codelix Studio” în descriere), plus Instagram/Facebook dacă există.
- Directoare de agenții: Clutch, GoodFirms, DesignRush, cu același nume, aceeași descriere, același link.
- Fiecare profil real, odată creat, se adaugă în `SITE.sameAs` din `src/lib/site.ts` (și profilul tău LinkedIn în `SITE.founderSameAs`). Ajung automat în datele structurate ale organizației. Doar profiluri reale și active.
- Cere-le clienților (cinstit, blghub, Nadin Auto, Poseidon Baits) un link „Site realizat de Tasta” în footer, către `https://tasta.dev`. Sunt cele mai relevante backlink-uri pe care le poți avea.
- Recenzii reale pe Google Business Profile de la acești clienți.

## 7. Testimoniale
`src/lib/testimonials.ts` e gol intenționat. Cere o frază reală unui client, pune-o acolo (RO + EN) și secțiunea apare singură pe prima pagină. Nu inventa.
