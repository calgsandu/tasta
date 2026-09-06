import { Hero } from "@/components/home/Hero";
import { Keys } from "@/components/home/Keys";
import { Work } from "@/components/home/Work";
import { Keyboard } from "@/components/home/Keyboard";
import { Manifesto } from "@/components/home/Manifesto";
import { Studio } from "@/components/home/Studio";
import { ProcessTeaser } from "@/components/home/ProcessTeaser";
import { ContactCTA } from "@/components/home/ContactCTA";

export function HomePage() {
  return (
    <>
      <Hero />
      <Keys />
      <Work />
      <Manifesto />
      <Studio />
      <Keyboard />
      <ProcessTeaser />
      <ContactCTA />
    </>
  );
}
