import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";
import { createPageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import { legalJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata("terms", "ro");

export default function TermsPage() {
  return (
    <LegalPage jsonLd={legalJsonLd("terms", "ro")} title="Termeni și condiții" updated="Actualizat: 6 septembrie 2026">
      <p>
        Folosind acest site, ești de acord cu regulile de mai jos. Le-am scris
        scurt și pe înțeles, pentru că și nouă ne displace limbajul de lemn.
      </p>

      <h2>Despre site</h2>
      <p>
        Site-ul {SITE.domain} prezintă serviciile studioului Tasta. Conținutul
        are caracter informativ: o discuție reală despre proiectul tău începe
        după ce ne lași adresa de e-mail sau ne scrii direct, iar condițiile de
        colaborare se stabilesc printr-un contract separat, semnat de ambele
        părți.
      </p>

      <h2>Proprietate intelectuală</h2>
      <p>
        Designul, textele, ilustrațiile și codul acestui site aparțin Tasta.
        Le poți cita cu link către sursă; nu le poți copia integral sau folosi
        comercial fără acordul nostru scris.
      </p>

      <h2>Limitarea răspunderii</h2>
      <p>
        Ne străduim ca informațiile de pe site să fie corecte și actuale, dar nu
        garantăm absența erorilor. Site-ul este oferit „ca atare&rdquo;, iar folosirea
        lui este pe propria răspundere. Nu răspundem pentru conținutul
        site-urilor externe către care facem trimitere.
      </p>

      <h2>Când ne lași adresa</h2>
      <p>
        Lăsarea adresei de e-mail nu creează nicio obligație contractuală
        pentru niciuna dintre părți. Înseamnă doar că te contactăm noi. Adresa
        este tratată conform{" "}
        <Link href="/politica-confidentialitate">politicii de confidențialitate</Link>.
      </p>

      <h2>Modificări</h2>
      <p>
        Putem actualiza acești termeni ocazional. Versiunea curentă, cu data
        actualizării, este întotdeauna cea publicată pe această pagină.
      </p>

      <h2>Contact</h2>
      <p>
        Întrebări despre acești termeni? Scrie-ne la{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </LegalPage>
  );
}
