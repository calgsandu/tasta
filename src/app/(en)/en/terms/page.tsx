import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";
import { createPageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import { legalJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata("terms", "en");

export default function TermsPage() {
  return (
    <LegalPage jsonLd={legalJsonLd("terms", "en")} title="Terms of use" updated="Updated: 6 September 2026">
      <p>
        By using this site you agree to the rules below. We kept them short and
        readable, because we dislike legalese as much as you do.
      </p>

      <h2>About the site</h2>
      <p>
        The site {SITE.domain} presents the services of the Tasta studio. The
        content is informational: a real conversation about your project starts
        once you leave your e-mail address or write to us directly, and the terms
        of any collaboration are set out in a separate contract signed by both
        sides.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The design, copy, illustrations and code of this site belong to Tasta. You
        may quote them with a link to the source; you may not copy them wholesale
        or use them commercially without our written consent.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        We do our best to keep the information here correct and current, but we
        don’t guarantee it is free of errors. The site is provided “as is” and you
        use it at your own risk. We aren’t responsible for the content of external
        sites we link to.
      </p>

      <h2>When you leave your address</h2>
      <p>
        Leaving your e-mail address creates no contractual obligation for either
        side. It only means we get in touch. The address is handled according to
        our <Link href="/en/privacy">privacy policy</Link>.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms occasionally. The current version, with its
        update date, is always the one published on this page.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Write to{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </LegalPage>
  );
}
