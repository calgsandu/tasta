import { LegalPage } from "@/components/legal/LegalPage";
import { createPageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = createPageMetadata("privacy", "ro");

export default function PrivacyPage() {
  return (
    <LegalPage title="Politica de confidențialitate" updated="Actualizat: iunie 2026">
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
          <strong>Formularul de contact:</strong> numele, adresa de e-mail,
          mesajul și bugetul estimat pe care le completezi tu. Le folosim doar ca
          să-ți răspundem la solicitare.
        </li>
        <li>
          <strong>Date tehnice anti-spam:</strong> adresa IP la trimiterea
          formularului, folosită exclusiv pentru limitarea abuzurilor. Nu o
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
        <li>Nu vindem și nu închiriem datele tale.</li>
        <li>Nu trimitem newslettere nesolicitate.</li>
      </ul>

      <h2>Cine mai procesează datele</h2>
      <p>
        E-mailurile din formular sunt livrate prin Resend (procesator de
        e-mail), iar site-ul este găzduit pe Vercel. Ambele procesează datele
        strict ca să funcționeze serviciul, conform propriilor politici de
        confidențialitate.
      </p>

      <h2>Cât păstrăm datele</h2>
      <p>
        Mesajele primite prin formular rămân în căsuța noastră de e-mail cât
        timp e relevantă conversația. Poți cere oricând ștergerea lor.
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
