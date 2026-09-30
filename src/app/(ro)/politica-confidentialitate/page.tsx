import { LegalPage } from "@/components/legal/LegalPage";
import { createPageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import { legalJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata("privacy", "ro");

export default function PrivacyPage() {
  return (
    <LegalPage jsonLd={legalJsonLd("privacy", "ro")} title="Politica de confidențialitate" updated="Actualizat: 6 septembrie 2026">
      <p>
        Pe scurt: colectăm puține date, doar ca să-ți putem răspunde, și nu le
        vindem nimănui. Mai jos, versiunea completă.
      </p>

      <h2>Cine suntem</h2>
      <p>
        Tasta, studio de design și dezvoltare. Ne poți scrie oricând la{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a> pentru orice întrebare
        legată de datele tale.
      </p>

      <h2>Ce date colectăm</h2>
      <ul>
        <li>
          <strong>Adresa ta de e-mail,</strong> atât. O lași tu, ca să te putem
          contacta. Nu cerem nume, mesaj sau altceva.
        </li>
        <li>
          <strong>Date tehnice anti-spam:</strong> adresa IP în momentul
          trimiterii, folosită exclusiv pentru limitarea abuzurilor. Nu o
          asociem cu un profil și nu o refolosim.
        </li>
        <li>
          <strong>Statistici anonime:</strong> folosim Umami, un instrument de
          analiză care nu folosește cookie-uri și nu identifică persoane. Vedem
          doar cifre agregate (câți vizitatori, ce pagini), niciodată cine ești.
        </li>
      </ul>

      <h2>Ce NU facem</h2>
      <ul>
        <li>Nu folosim cookie-uri de urmărire sau publicitate.</li>
        <li>Nu cerem date de care nu avem nevoie ca să-ți răspundem.</li>
        <li>Nu vindem și nu închiriem datele tale.</li>
        <li>Nu trimitem newslettere nesolicitate.</li>
      </ul>

      <h2>Cine mai procesează datele</h2>
      <p>
        E-mailurile sunt livrate prin Resend (procesator de e-mail), iar
        site-ul este găzduit pe Vercel. Adresa ta ajunge și în sistemul nostru
        intern de evidență a solicitărilor, găzduit tot de noi. Toate
        procesează datele strict ca să funcționeze serviciul, conform
        propriilor politici de confidențialitate.
      </p>

      <h2>Cât păstrăm datele</h2>
      <p>
        Adresa ta rămâne în căsuța noastră de e-mail și în evidența
        solicitărilor cât timp e relevantă conversația, cel mult doi ani de la
        ultimul contact. Poți cere oricând ștergerea, mai devreme.
      </p>

      <h2>Drepturile tale</h2>
      <p>
        Poți cere accesul la datele tale, corectarea sau ștergerea lor, printr-un
        simplu e-mail la <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        Răspundem în cel mult 30 de zile, de obicei mult mai repede.
      </p>
    </LegalPage>
  );
}
