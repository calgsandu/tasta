import { InkPage } from "@/components/experience/InkPage";
import { Keyboard } from "@/components/home/Keyboard";

/** The contact page is the keyboard: type your email, press Enter. */
export function ContactPage() {
  return (
    <>
      <InkPage />
      <Keyboard title="contact.title" sub="contact.sub" id="contact" tall />
    </>
  );
}
