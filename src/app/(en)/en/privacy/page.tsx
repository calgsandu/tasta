import { LegalPage } from "@/components/legal/LegalPage";
import { createPageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import { legalJsonLd } from "@/lib/structured-data";

export const metadata = createPageMetadata("privacy", "en");

export default function PrivacyPage() {
  return (
    <LegalPage jsonLd={legalJsonLd("privacy", "en")} title="Privacy policy" updated="Updated: 6 September 2026">
      <p>
        Short version: we collect very little, only so we can reply, and we
        never sell it. The full version is below.
      </p>

      <h2>Who we are</h2>
      <p>
        Tasta, a design and development studio in Chișinău. Write to us at{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with any question about
        your data.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Your e-mail address,</strong> and nothing else. You leave it so
          we can contact you. We don’t ask for a name, a message or anything else.
        </li>
        <li>
          <strong>Anti-spam technical data:</strong> your IP address at the moment
          you send it, used only to limit abuse. We don’t attach it to a profile
          and we don’t reuse it.
        </li>
        <li>
          <strong>Anonymous statistics:</strong> we use Umami, an analytics tool
          that sets no cookies and identifies nobody. We see aggregate numbers
          (how many visitors, which pages), never who you are.
        </li>
      </ul>

      <h2>What we don’t do</h2>
      <ul>
        <li>No tracking or advertising cookies.</li>
        <li>We don’t ask for data we don’t need in order to reply.</li>
        <li>We don’t sell or rent your data.</li>
        <li>No unsolicited newsletters.</li>
      </ul>

      <h2>Who else processes it</h2>
      <p>
        E-mails are delivered through Resend (an e-mail processor) and the site is
        hosted on Vercel. Your address also reaches our own internal record of
        enquiries, hosted by us. All of them process the data strictly to make the
        service work, under their own privacy policies.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Your address stays in our mailbox and in the enquiry record for as long as
        the conversation is relevant, at most two years after the last contact.
        You can ask us to delete it sooner, at any time.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask for access to your data, or for it to be corrected or deleted,
        with a plain e-mail to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        We answer within 30 days at the latest, usually much sooner.
      </p>
    </LegalPage>
  );
}
