import type { Locale } from "@/lib/routes";
import type { ServiceId } from "@/lib/services";

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type GuideFaqItem = {
  q: string;
  a: string;
};

export type GuideCopy = {
  kicker: string;
  seoTitle: string;
  metaDesc: string;
  h1: string;
  lead: string;
  sections: GuideSection[];
  faq: GuideFaqItem[];
};

export type Guide = {
  id: string;
  legend: string;
  publishedAt: string;
  updatedAt: string;
  readTime: Record<Locale, string>;
  serviceId: ServiceId;
  projectIds: string[];
  keywords: string[];
  copy: Record<Locale, GuideCopy>;
};

export const GUIDES: Guide[] = [
  {
    id: "plati-maib-nextjs",
    legend: "1",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    readTime: { ro: "6 min lectură", en: "6 min read" },
    serviceId: "web",
    projectIds: ["cinstit"],
    keywords: ["maib e-commerce", "plăți online Moldova", "Next.js", "Apple Pay Moldova", "PostgreSQL", "Drizzle ORM"],
    copy: {
      ro: {
        kicker: "E-commerce & plăți · Moldova",
        seoTitle: "Integrare plăți maib în magazin online Next.js",
        metaDesc:
          "Cum integrăm plățile cu cardul prin maib și Apple Pay în magazine online Next.js din Moldova: webhooks idempotente, rezervarea stocului și sesiuni expirate.",
        h1: "Integrarea plăților maib într-un magazin online Next.js.",
        lead:
          "În Republica Moldova, o integrare corectă cu procesatorul maib nu înseamnă doar să trimiți clientul pe pagina de plată: înseamnă confirmare server-to-server prin webhook idempotent, rezervare temporară de stoc în Postgres și curățarea automată a comenzilor abandonate.",
        sections: [
          {
            heading: "De ce redirecționarea din browser pierde comenzi plătite",
            paragraphs: [
              "Cea mai frecventă greșeală în magazinele făcute pe plugin-uri este confirmarea comenzii doar când cumpărătorul se întoarce pe pagina de succes (return URL). Pe mobil, mulți clienți aprobă plata 3D Secure în aplicația bancară și închid tab-ul din Safari sau Chrome înainte ca browserul să revină în magazin.",
              "Dacă magazinul așteaptă doar browserul, banii sunt trași de pe card, dar comanda rămâne neplătită în panou și stocul nu scade. Într-o arhitectură Next.js corectă, pagina de retur doar afișează starea curentă, în timp ce adevărul financiar vine exclusiv prin callback-ul criptografic trimis de serverul maib direct către ruta ta de webhook.",
            ],
            bullets: [
              "Verificarea semnăturii la fiecare callback înainte de orice scriere în baza de date",
              "Procesare idempotentă: două notificări identice de la bancă nu emit niciodată două confirmări sau două e-mailuri",
              "Interogare activă a stării tranzacției pentru sesiunile rămase în așteptare mai mult de câteva minute",
            ],
          },
          {
            heading: "Rezervarea stocului și curățarea sesiunilor abandonate",
            paragraphs: [
              "Când doi clienți pun în coș ultima bucată dintr-un produs și intră simultan în plata cu cardul, nu poți scădea stocul doar după plată — riști să încasezi banii de două ori pentru un singur produs fizic. Invers, dacă scazi stocul definitiv când se apasă butonul de checkout, coșurile abandonate blochează marfa din depozit.",
              "În proiecte precum cinstit.md rezolvăm asta printr-o tranzacție PostgreSQL: la inițierea sesiunii maib blocăm cantitatea cu un termen de expirare scurt. Dacă webhook-ul confirmă plata, rezervarea devine comandă fermă; dacă sesiunea expiră fără plată, un proces automat eliberează stocul înapoi în catalog.",
            ],
          },
          {
            heading: "Apple Pay, Google Pay și monedă în MDL",
            paragraphs: [
              "Majoritatea comenzilor din Chișinău și din restul Moldovei vin de pe telefon. Când checkout-ul suportă Apple Pay și Google Pay prin pagina găzduită maib, clientul plătește cu Face ID în câteva secunde, fără să-și caute cardul prin portofel.",
              "Toate sumele se calculează în baza de date în unități întregi (bani, nu numere cu virgulă mobilă în JavaScript), inclusiv reducerile din coduri promoționale și pragul de livrare gratuită, astfel încât totalul trimis băncii să corespundă la ban cu factura internă.",
            ],
          },
          {
            heading: "Cum testăm înainte de lansare",
            paragraphs: [
              "Înainte să deschidem plățile reale, rulăm teste automate pe toate stările neplăcute: card respins la 3D Secure, webhook întârziat, callback duplicat, sumă modificată și rambursare parțială sau totală din panoul de administrare.",
              "Un magazin online cu plăți maib, panou propriu de produse și comenzi construit de la zero în Next.js se încadrează la noi între 800 € și 1.500 €, cu codul și contul de comerciant 100% pe firma ta.",
            ],
          },
        ],
        faq: [
          {
            q: "Cine semnează contractul cu maib pentru procesarea cardurilor?",
            a: "Firma ta semnează direct contractul de e-commerce cu maib, iar banii încasați intră direct în contul bancar al companiei tale. Noi ne ocupăm complet de integrarea tehnică, testele din mediul sandbox și trecerea în producție.",
          },
          {
            q: "Funcționează și Apple Pay sau Google Pay pe telefon?",
            a: "Da. Prin checkout-ul maib e-commerce activăm plata rapidă cu Apple Pay și Google Pay, alături de cardurile Visa și Mastercard emise în Moldova sau în străinătate.",
          },
          {
            q: "Cât durează și cât costă un magazin online cu plăți maib?",
            a: "Un magazin online complet construit în Next.js cu plăți maib, coș, filtre și panou de administrare durează 2-3 luni și costă între 800 € și 1.500 €, preț fix în contract.",
          },
        ],
      },
      en: {
        kicker: "E-commerce & payments · Moldova",
        seoTitle: "Integrating maib card payments in Next.js stores",
        metaDesc:
          "How we integrate maib online card acquiring and Apple Pay into Next.js stores in Moldova: idempotent webhooks, Postgres stock reservations and stale checkouts.",
        h1: "Integrating maib card payments in a Next.js online store.",
        lead:
          "In the Republic of Moldova, a production-grade maib integration is more than redirecting a buyer to a hosted checkout URL: it requires cryptographic server-to-server webhook verification, temporary Postgres stock reservations and automated cleanup of abandoned payment sessions.",
        sections: [
          {
            heading: "Why browser return URLs lose paid orders",
            paragraphs: [
              "The most common failure in plugin-based shops is marking an order paid only when the buyer's browser hits the success return URL. On mobile phones, shoppers routinely approve 3D Secure inside their banking app and close Safari or Chrome before the redirect finishes.",
              "If your store trusts the browser redirect alone, the buyer's card is charged while the order sits unpaid in your admin panel. In our Next.js architecture, the return page only reads current state — financial truth comes strictly from maib's signed server-to-server callback hitting an idempotent webhook route.",
            ],
            bullets: [
              "Cryptographic signature validation before touching any database row",
              "Idempotent state transitions so duplicate bank retries never send duplicate confirmation emails or double-deduct stock",
              "Active status reconciliation for pending sessions that never received a final browser return",
            ],
          },
          {
            heading: "Stock reservation and stale checkout remediation",
            paragraphs: [
              "When two buyers try to purchase the last unit in stock at the exact same minute, deducting inventory only after payment risks charging two cards for one physical item. Deducting permanently before payment lets abandoned carts lock up your warehouse.",
              "On storefronts like cinstit.md, initiating a maib session acquires a short-lived stock reservation inside a PostgreSQL transaction. When the signed webhook confirms payment, the reservation commits into a fulfilled order; if the payment window expires, a remediation job releases the stock back to the live catalog.",
            ],
          },
          {
            heading: "Apple Pay, Google Pay and integer MDL arithmetic",
            paragraphs: [
              "Most retail traffic in Chișinău and across Moldova happens on mobile. Enabling Apple Pay and Google Pay through maib's acquiring flow turns checkout into a three-second biometric tap instead of typing 16 card digits.",
              "Every cart line, discount code and free-shipping threshold is computed in integer minor units (bani) on the server rather than floating-point JavaScript numbers, guaranteeing the exact MDL figure sent to the bank matches your internal invoice.",
            ],
          },
          {
            heading: "Automated testing before going live",
            paragraphs: [
              "Before flipping production keys, we run automated payment tests covering failed 3DS challenges, delayed callbacks, replayed webhooks and refunds triggered from the store's internal admin panel.",
              "A complete custom Next.js online store with maib card acquiring, product catalog and admin panel runs €800 to €1,500 at a fixed contract price, with 100% of the code and merchant account owned by your company.",
            ],
          },
        ],
        faq: [
          {
            q: "Who signs the merchant agreement with maib?",
            a: "Your company signs the e-commerce merchant contract directly with maib, so settled funds land straight in your business bank account. We handle the full technical integration, sandbox testing and production rollout.",
          },
          {
            q: "Does mobile checkout support Apple Pay and Google Pay?",
            a: "Yes. Through maib's e-commerce gateway we enable Apple Pay and Google Pay alongside domestic and international Visa and Mastercard cards.",
          },
          {
            q: "How much does a Next.js store with maib payments cost?",
            a: "A complete custom online store with maib payments, category filters and an admin panel takes 2-3 months and costs between €800 and €1,500 at a fixed price under contract.",
          },
        ],
      },
    },
  },
  {
    id: "cat-costa-site-moldova",
    legend: "2",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    readTime: { ro: "5 min lectură", en: "5 min read" },
    serviceId: "web",
    projectIds: ["poseidon", "cinstit"],
    keywords: ["cât costă un site Chișinău", "preț creare site Moldova", "Next.js vs WordPress", "preț magazin online"],
    copy: {
      ro: {
        kicker: "Prețuri & arhitectură · Moldova și România",
        seoTitle: "Cât costă un site în Moldova: Next.js vs WordPress",
        metaDesc:
          "Cât costă un site de prezentare sau un magazin online în Chișinău și România (200 € – 1.500 €): diferența reală dintre Next.js custom și șabloanele WordPress.",
        h1: "Cât costă un site în Moldova și de ce nu folosim șabloane WordPress.",
        lead:
          "La Tasta, proiectele web și automatizările costă între 200 € și 1.500 €, cu preț fix trecut în contract: 350 € – 700 € pentru un site de prezentare construit de la zero în Next.js, 800 € – 1.500 € pentru un magazin online sau o aplicație cu panou intern, și 200 € – 900 € pentru automatizări.",
        sections: [
          {
            heading: "Cum se împarte concret bugetul între 200 € și 1.500 €",
            paragraphs: [
              "Majoritatea agențiilor ascund prețurile în spatele unui formular lung ca să ghicească bugetul clientului la telefon. Noi preferăm repere clare înainte să ne lași emailul, ca să știi din start unde se încadrează proiectul tău.",
            ],
            bullets: [
              "200 € – 400 €: o automatizare punctuală între aplicațiile firmei (comenzi, facturi, alerte, sincronizare de tabel)",
              "350 € – 700 €: site de prezentare rapid sau catalog curat în Next.js, optimizat pentru mobil, cu SEO tehnic inclus și livrare în 3-5 săptămâni",
              "800 € – 1.500 €: magazin online complet cu plăți maib, importuri automate de stoc B2B sau aplicație web cu conturi, CRM și panou propriu de administrare (2-3 luni)",
            ],
          },
          {
            heading: "Costul ascuns al unui site ieftin pe temă WordPress cumpărată",
            paragraphs: [
              "O temă WordPress de 60 $ instalată cu WooCommerce și 25 de plugin-uri pare ieftină în prima lună. După jumătate de an apar costurile reale: pagina de produs se încarcă în 5 secunde pe conexiune mobilă 4G, filtrele pe mărci și preț blochează baza de date când treci de câteva sute de produse, iar o actualizare de plugin strică coșul în mijlocul unei campanii.",
              "În plus, panoul de administrare ajunge plin de reclame la versiuni Pro și meniuri pe care nimeni din echipă nu vrea să le atingă de frică să nu strice așezarea în pagină.",
            ],
          },
          {
            heading: "Ce primești diferit când construim în Next.js și Postgres",
            paragraphs: [
              "În loc să cârpim un șablon general făcut pentru zece mii de firme, scriem exact paginile, filtrele și baza de date (PostgreSQL / Neon) de care are nevoie afacerea ta. Panoul intern de administrare are doar câmpurile pe care le folosești zilnic: produse, variante, prețuri, comenzi sau articole.",
              "Pentru că nu există plugin-uri greoaie, paginile se deschid aproape instant pe telefon, scorurile Core Web Vitals din Google rămân pe verde, iar SEO tehnic — sitemap, date structurate Schema.org, imagini Open Graph și hreflang bilingv — este construit direct în cod.",
            ],
          },
          {
            heading: "Proprietate totală, fără abonamente care te țin captiv",
            paragraphs: [
              "După lansare ai 30 de zile de ajustări incluse în prețul proiectului. Domeniul, codul sursă și baza de date sunt pe numele firmei tale din prima zi: dacă peste un an vrei să schimbi găzduirea sau să lucrezi cu alt dezvoltator, nu depinzi de nicio licență proprietară.",
            ],
          },
        ],
        faq: [
          {
            q: "Prețul stabilit la început poate crește pe parcurs?",
            a: "Nu, cât timp lista de livrabile rămâne aceeași. Trecem suma fixă (între 200 € și 1.500 €) și termenul în contract înainte să scriem prima linie de cod.",
          },
          {
            q: "Ce costuri lunare rămân după lansarea site-ului?",
            a: "Doar infrastructura reală pe conturile tale (domeniu și găzduire Vercel sau server propriu, care pentru un site de prezentare sau magazin mic sunt adesea zero sau câțiva euro pe lună). Mentenanța noastră lunară este complet opțională.",
          },
          {
            q: "Pot începe cu o variantă simplă și să adaug funcții mai târziu?",
            a: "Da. Putem lansa întâi catalogul public și comenzile simple (350 € – 700 €), iar ulterior să adăugăm plăți online cu cardul sau sincronizare automată cu furnizorii B2B.",
          },
        ],
      },
      en: {
        kicker: "Pricing & architecture · Moldova & Romania",
        seoTitle: "Website cost in Moldova: Next.js vs WordPress",
        metaDesc:
          "What a marketing website or online store costs in Chișinău and Romania (€200–€1,500), and why custom Next.js + Postgres beats plugin-heavy WordPress themes.",
        h1: "What a website costs in Moldova — and why we skip WordPress themes.",
        lead:
          "At Tasta, web and automation projects cost between €200 and €1,500 at a fixed price signed in a contract: €350 – €700 for a custom Next.js marketing website, €800 – €1,500 for a full online store or web app with an admin panel, and €200 – €900 for process automation.",
        sections: [
          {
            heading: "How the €200 – €1,500 range breaks down in practice",
            paragraphs: [
              "Most agencies hide numbers behind a 12-field form so they can size up your budget on a sales call. Here is how our fixed-price brackets actually map to deliverables before you ever leave your email.",
            ],
            bullets: [
              "€200 – €400: a focused automation connecting existing business tools (orders, invoices, alerts, spreadsheet sync)",
              "€350 – €700: a fast custom Next.js marketing site or product catalog, mobile-first with technical SEO included, delivered in 3-5 weeks",
              "€800 – €1,500: a full online store with maib card payments, automated B2B distributor sync or a custom web application with accounts, CRM and internal admin panel (2-3 months)",
            ],
          },
          {
            heading: "The hidden tax of a cheap bought WordPress theme",
            paragraphs: [
              "A $60 WordPress theme stacked with WooCommerce and 25 plugins feels cheap in month one. Six months later the real bill arrives: product pages take five seconds on mobile 4G, multi-attribute filters choke the database past a few hundred SKUs, and a routine plugin update breaks checkout mid-campaign.",
              "Meanwhile your staff avoids touching the admin dashboard because it is cluttered with upsell banners and fragile page-builder blocks.",
            ],
          },
          {
            heading: "What changes when you build on Next.js and PostgreSQL",
            paragraphs: [
              "Instead of bending a bloated multipurpose template, we build the exact pages, database schema (PostgreSQL / Neon) and clean admin panel your team uses daily: products, variants, prices, orders or articles.",
              "With zero plugin bloat, mobile pages open almost instantly, Google Core Web Vitals stay green, and technical SEO — XML sitemaps, Schema.org entity graphs, generated Open Graph cards and bilingual hreflang — ships natively in code.",
            ],
          },
          {
            heading: "Full code ownership with zero lock-in",
            paragraphs: [
              "Every launch includes 30 days of post-launch adjustments. Your domain, source code repository and database belong to your company from day one — no proprietary platform fees holding your storefront hostage.",
            ],
          },
        ],
        faq: [
          {
            q: "Can the agreed project price increase mid-build?",
            a: "No, as long as the scope stays the same. We lock the fixed price (€200–€1,500) and delivery timeline in a signed contract before writing code.",
          },
          {
            q: "What ongoing monthly costs exist after launch?",
            a: "Only raw infrastructure on your own accounts (domain renewal and Vercel or VPS hosting, which for marketing sites and smaller stores is often free or a few euros per month). Monthly maintenance from us is strictly optional.",
          },
          {
            q: "Can we launch lean first and add features later?",
            a: "Yes. Many clients launch a fast public catalog and simple order flow first (€350–€700), then add online card acquiring or automated B2B supplier sync as volume grows.",
          },
        ],
      },
    },
  },
  {
    id: "sincronizare-stoc-b2b",
    legend: "3",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    readTime: { ro: "6 min lectură", en: "6 min read" },
    serviceId: "auto",
    projectIds: ["cinstit", "nadin"],
    keywords: ["sincronizare stoc B2B", "import produse furnizori", "automatizare magazin online", "PostgreSQL", "API", "XLSX SOAP"],
    copy: {
      ro: {
        kicker: "Automatizări & e-commerce · B2B",
        seoTitle: "Sincronizare automată stoc și prețuri B2B în magazin",
        metaDesc:
          "Cum automatizăm importul de produse, stocuri și prețuri de la furnizori B2B (API, SOAP, Excel) în magazine online din Moldova și România (200 € – 900 €).",
        h1: "Sincronizarea automată de stoc și prețuri cu distribuitorii B2B.",
        lead:
          "Când vinzi sute sau mii de produse care vin din depozitele furnizorilor B2B, actualizarea manuală din fișiere Excel garantează două pierderi: vinzi la preț vechi când furnizorul scumpește marfa, sau încasezi comenzi pentru produse deja epuizate.",
        sections: [
          {
            heading: "Realitatea furnizorilor din Moldova și România: API, SOAP și Excel",
            paragraphs: [
              "Pe hârtie, toți distribuitorii promit un API modern. În practică, un furnizor mare de electronice îți dă un API JSON paginat, un importator de piese auto trimite un serviciu SOAP vechi sau tabele Excel pe e-mail, iar al treilea schimbă denumirile coloanelor fără avertisment.",
              "De aceea construim conectori dedicați în TypeScript sau fluxuri n8n care citesc fiecare sursă în formatul ei nativ și traduc totul într-o singură structură curată în baza ta de date PostgreSQL.",
            ],
            bullets: [
              "Mapare stabilă pe cod unic de furnizor (SKU / cod OEM), nu pe titlul produsului",
              "Reguli automate de adaos comercial pe categorie, brand sau prag de preț, cu păstrarea prețurilor editate manual în promoții",
              "Copierea și optimizarea imaginilor pe CDN propriu (Cloudinary), ca magazinul tău să nu depindă de serverul lent al distribuitorului",
            ],
          },
          {
            heading: "Normalizarea atributelor pentru filtre rapide în magazin",
            paragraphs: [
              "Un furnizor scrie „16 GB”, altul „16GB RAM”, iar al treilea pune memoria direct în descriere. Dacă le imporți brut, clientul care filtrează categoria vede trei bife diferite pentru același lucru.",
              "La import curățăm și normalizăm specificațiile tehnice în atribute structurate, astfel încât filtrele pe preț, brand, subcategorie și parametri să răspundă instant pe mobil și desktop — exact cum funcționează pe cinstit.md pe mai mult de 20 de categorii.",
            ],
          },
          {
            heading: "Protecție împotriva fișierelor stricate de la furnizor",
            paragraphs: [
              "Cel mai periculos moment într-o sincronizare automată este când serverul furnizorului răspunde cu o listă goală sau cu prețul zero din cauza unei erori interne la ei. Un script naiv îți șterge tot magazinul în zece secunde.",
              "Fiecare pipeline construit de noi validează mai întâi datele într-un pas intermediar: dacă numărul de repere scade brusc peste un prag sigur sau apar prețuri invalide, sincronizarea se oprește fără să atingă catalogul public și îți trimite imediat o alertă cu eroarea exactă.",
            ],
          },
          {
            heading: "Cât durează și cât costă o astfel de automatizare",
            paragraphs: [
              "Un conector de import și sincronizare recurentă de stoc și prețuri se livrează în câteva zile până la două săptămâni și costă între 200 € și 900 €, în funcție de numărul de distribuitori și de complexitatea regulilor de catalog.",
            ],
          },
        ],
        faq: [
          {
            q: "Pot păstra descrierile sau prețurile modificate manual de mine?",
            a: "Da. Marcăm câmpurile editate manual în panoul de administrare, astfel încât sincronizarea automată să actualizeze doar stocul furnizorului fără să suprascrie textele, ilustrațiile sau reducerile tale.",
          },
          {
            q: "Cât de des se actualizează stocurile din B2B?",
            a: "După cât de des permite furnizorul: la fiecare 15-30 de minute pentru API-uri rapide, la câteva ore pentru cataloage mari sau instant în momentul în care încarci o listă nouă Excel în panou.",
          },
          {
            q: "Cât costă automatizarea importului de produse?",
            a: "Între 200 € și 900 € (preț fix în contract), în funcție de formatul datelor (Excel, XML/SOAP, API REST) și de numărul de furnizori conectați.",
          },
        ],
      },
      en: {
        kicker: "Automation & e-commerce · B2B",
        seoTitle: "Automated B2B distributor stock & price sync",
        metaDesc:
          "How we automate B2B distributor product, stock and pricing imports (REST APIs, SOAP/XML, Excel) into Postgres storefronts in Moldova and Romania (€200–€900).",
        h1: "Automated B2B distributor stock and price synchronization.",
        lead:
          "Once an online store sells hundreds or thousands of SKUs sourced from B2B distributors, manual Excel uploads guarantee two margin leaks: selling below cost after a supplier price hike, or taking card payments for items that sold out yesterday.",
        sections: [
          {
            heading: "Supplier reality in Moldova and Romania: REST, SOAP and Excel",
            paragraphs: [
              "Every distributor promises a clean API; in reality, one electronics wholesaler exposes paginated JSON, an auto-parts importer runs legacy SOAP or emails `.xlsx` sheets, and a third renames columns without notice.",
              "We build dedicated TypeScript ingestion workers and n8n pipelines that parse each supplier's native format and normalize everything into a single clean PostgreSQL schema.",
            ],
            bullets: [
              "Deterministic matching on supplier SKU / OEM part codes rather than fragile product titles",
              "Automated markup rules per category, brand or price bracket while respecting manually pinned promo prices",
              "Background image migration onto a fast CDN (Cloudinary) so your storefront never waits on a slow B2B server",
            ],
          },
          {
            heading: "Attribute normalization for instant category filters",
            paragraphs: [
              "One supplier writes '16 GB', another '16GB RAM', and a third buries specs inside raw HTML descriptions. Importing feeds verbatim turns your category filter sidebar into a mess.",
              "During ingestion we normalize raw attributes into structured database columns so multi-facet filters (price, brand, subcategory, specs) respond instantly — the exact pattern powering 20+ categories on cinstit.md.",
            ],
          },
          {
            heading: "Guardrails against corrupted supplier feeds",
            paragraphs: [
              "The most dangerous moment in automated catalog sync is when a distributor's API returns an empty payload or zeroed prices during their own maintenance window. A naive cron script wipes your live store in seconds.",
              "Every sync pipeline stages incoming rows first and checks sanity thresholds: if SKU counts drop sharply or prices fail validation, the job aborts before touching live inventory and sends an instant alert.",
            ],
          },
          {
            heading: "Timeline and fixed pricing",
            paragraphs: [
              "A recurring B2B catalog, stock and pricing sync pipeline ships in a few days to two weeks and costs between €200 and €900 at a fixed contract price, depending on supplier count and transformation rules.",
            ],
          },
        ],
        faq: [
          {
            q: "Will automatic sync overwrite product descriptions or promos I edited manually?",
            a: "No. Admin-edited titles, descriptions, photos and promotional prices are flagged as locked so recurring sync updates stock quantities without wiping your merchandising work.",
          },
          {
            q: "How frequently do stock levels update?",
            a: "As often as the supplier allows: every 15-30 minutes for REST APIs, every few hours for heavy XML/SOAP feeds, or immediately upon dropping a new Excel price list into your admin panel.",
          },
          {
            q: "How much does B2B stock synchronization cost?",
            a: "Between €200 and €900 locked in a signed contract, depending on feed format (Excel, XML/SOAP, REST API) and how many suppliers we connect.",
          },
        ],
      },
    },
  },
  {
    id: "aplicatie-stoc-crm-facturare",
    legend: "4",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    readTime: { ro: "6 min lectură", en: "6 min read" },
    serviceId: "auto",
    projectIds: ["nadin", "blghub"],
    keywords: ["aplicație stoc și facturare", "CRM la comandă Moldova", "ERP mic business", "PostgreSQL", "Next.js", "2FA"],
    copy: {
      ro: {
        kicker: "Gestiune internă & CRM · Postgres",
        seoTitle: "Aplicație web de stoc, CRM și facturare la comandă",
        metaDesc:
          "Când merită o aplicație web de stoc, prețuri, CRM și facturare legată direct la catalogul public (800 € – 1.500 €) în loc de abonamente SaaS și Excel.",
        h1: "Aplicații web de stoc, CRM și facturare pe aceeași bază de date cu site-ul.",
        lead:
          "Multe firme mici din Moldova și România plătesc lunar pentru trei programe separate și tot în Excel își țin stocul real, pentru că site-ul public nu comunică în timp real cu vânzările de la tejghea și cu facturarea.",
        sections: [
          {
            heading: "Problema celor două baze de date care nu se potrivesc niciodată",
            paragraphs: [
              "Când catalogul de pe site stă într-un CMS separat de programul în care echipa scade marfa vândută la telefon sau în depozit, apar zilnic aceleași apeluri inutile: clientul vede produsul „în stoc” pe site, sună și află că s-a vândut acum două zile.",
              "În proiectul Nadin Auto (peste 2.000 de piese de caroserie organizate pe mărci, modele și ani de fabricație) am eliminat complet sincronizarea dintre două sisteme punând catalogul public și aplicația internă a firmei pe exact aceeași bază de date PostgreSQL.",
            ],
          },
          {
            heading: "Ce intră într-un panou operațional construit pe fluxul firmei tale",
            paragraphs: [
              "Un CRM sau ERP gigant cumpărat la abonament are 200 de ecrane pe care nu le folosește nimeni și tot îi lipsește exact regula ta de preț sau de depozit. Când îl construim la comandă în Next.js, fiecare ecran urmărește pașii reali ai echipei.",
            ],
            bullets: [
              "Stoc pe unul sau mai multe depozite, actualizat instant la fiecare vânzare sau import de listă de la furnizor",
              "Generare rapidă de facturi și documente PDF direct din comandă, fără reintroducerea datelor clientului",
              "Evidență financiară clară: încasări casă și bancă, cheltuieli operaționale și închidere de lună cu cifre calculate direct în SQL",
              "Catalog public bilingv (română / rusă sau engleză) alimentat automat din aceleași repere active",
            ],
          },
          {
            heading: "Securitate pentru unelte interne accesibile din browser",
            paragraphs: [
              "O aplicație de gestiune accesibilă de pe laptop sau telefon, fără VPN complicat, trebuie protejată serios. Implementăm conturi pe roluri pentru angajați, autentificare obligatorie în doi pași (2FA cu cod TOTP din telefon) și jurnal pentru modificările sensibile de stoc sau preț.",
              "Datele stau într-o bază PostgreSQL izolată, cu backup-uri automate, pe contul firmei tale.",
            ],
          },
          {
            heading: "Cost fix (800 € – 1.500 €) vs abonamente per utilizator la nesfârșit",
            paragraphs: [
              "Un SaaS de gestiune taxat pe fiecare angajat adună mii de euro în doi-trei ani și nu îți aparține niciodată. O aplicație web internă construită de Tasta costă între 800 € și 1.500 € o singură dată (sau 200 € – 900 € dacă automatizăm și legăm doar uneltele pe care le ai deja), fără taxă per utilizator adăugat.",
            ],
          },
        ],
        faq: [
          {
            q: "Există limită sau taxă lunară pentru câți angajați folosesc aplicația?",
            a: "Nu. Aplicația este a firmei tale: poți adăuga oricâți colegi în panoul de administrare fără niciun cost suplimentar per utilizator.",
          },
          {
            q: "Se pot importa datele noastre vechi din Excel?",
            a: "Da. Scriem scripturi de migrare care curăță și importă nomenclatorul existent de produse, stocuri, mărci și clienți direct din fișierele voastre Excel.",
          },
          {
            q: "Cât durează construcția unei aplicații de stoc și CRM?",
            a: "Între 6 și 12 săptămâni, cu livrare etapizată pe un link de test real: întâi nomenclatorul și stocul, apoi vânzările, facturarea și rapoartele financiare.",
          },
        ],
      },
      en: {
        kicker: "Internal tools & CRM · Postgres",
        seoTitle: "Custom stock, CRM & invoicing web app in Postgres",
        metaDesc:
          "When to build a custom Next.js + Postgres stock, CRM and invoicing web app (€800–€1,500) sharing one database with your public catalog over per-seat SaaS.",
        h1: "Custom stock, CRM and invoicing apps sharing one database with your catalog.",
        lead:
          "Many small trading and service businesses in Moldova and Romania pay monthly for three disconnected tools and still track real inventory in Excel because their public website does not share a live database with counter sales and invoicing.",
        sections: [
          {
            heading: "The two-database trap that creates daily stock mismatches",
            paragraphs: [
              "Whenever a public catalog lives in a separate CMS from the tool staff use to record phone or warehouse sales, buyers see items marked 'in stock' that sold out two days ago.",
              "On Nadin Auto (2,000+ auto body parts structured by make, model and production years), we eliminated sync lag completely by running both the public search catalog and the company's internal stock, pricing and finance app against one shared PostgreSQL database.",
            ],
          },
          {
            heading: "What goes into a tailored internal operations app",
            paragraphs: [
              "Off-the-shelf ERP suites ship 200 screens nobody touches while still missing your actual pricing or warehouse workflow. Building custom in Next.js keeps every screen fast and matched to daily operations.",
            ],
            bullets: [
              "Multi-warehouse live inventory updated atomically on every counter sale, online order or supplier Excel import",
              "One-click PDF invoice generation straight from an order without re-typing client details",
              "Built-in financial ledger: cash and bank registers, operating expenses and month-end close computed directly in SQL",
              "Bilingual public catalog (Romanian / Russian or English) driven automatically from active inventory rows",
            ],
          },
          {
            heading: "Security for browser-based internal business tools",
            paragraphs: [
              "An operations panel accessible from any laptop or phone without clumsy VPNs needs real access controls. We ship role-based staff accounts, mandatory TOTP two-factor authentication (2FA) and audit logs around stock and price edits, backed by automated PostgreSQL backups on your own cloud account.",
            ],
          },
          {
            heading: "One fixed build (€800 – €1,500) vs endless per-seat SaaS fees",
            paragraphs: [
              "Per-user SaaS subscriptions compound into thousands of euros over two or three years while locking up your operational data. A custom internal web app from Tasta runs €800 to €1,500 once (or €200 to €900 when automating and connecting tools you already use), with zero per-employee licensing fees.",
            ],
          },
        ],
        faq: [
          {
            q: "Is there a per-user fee as our team grows?",
            a: "No. You own the application outright and can create as many staff accounts as your company needs at zero per-seat cost.",
          },
          {
            q: "Can you migrate our existing spreadsheets into the new database?",
            a: "Yes. We write deterministic migration scripts that clean and import your existing Excel product catalogs, warehouse stock, categories and client records.",
          },
          {
            q: "How long does a custom stock and CRM app take to ship?",
            a: "Typically 6 to 12 weeks, shipped in stages on a live test URL: catalog and stock first, followed by sales, PDF invoicing and financial reporting.",
          },
        ],
      },
    },
  },
];
