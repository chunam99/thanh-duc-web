import type { SiteContent } from "@/lib/types";
import Link from "next/link";
import { About } from "./About";
import { Contact } from "./Contact";
import { Cta } from "./Cta";
import { Hero } from "./Hero";
import { Partners } from "./Partners";
import { Reasons } from "./Reasons";
import { Services } from "./Services";
import { Team } from "./Team";
import { SlideIn } from "./SlideIn";
import { Header } from "./Header";

export function LandingPage({ content }: { content: SiteContent }) {
  return (
    <div className="min-h-screen bg-[#edf2f7] px-0">
      <Header phone={content.contact.phone} />
      <main className="w-full bg-white">
        <SlideIn>
          <Hero data={content.hero} />
        </SlideIn>
        <SlideIn delay={60}>
          <About data={content.about} />
        </SlideIn>
        <SlideIn>
          <Services data={content.services} />
        </SlideIn>
        <SlideIn delay={60}>
          <Reasons data={content.reasons} />
        </SlideIn>
        <SlideIn>
          <Team data={content.team} />
        </SlideIn>
        <SlideIn delay={60}>
          <Partners data={content.partners} />
        </SlideIn>
        <SlideIn>
          <Cta data={content.cta} />
        </SlideIn>
        <SlideIn delay={60}>
          <Contact data={content.contact} />
        </SlideIn>
      </main>
    </div>
  );
}
