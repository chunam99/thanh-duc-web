"use client";

import type { SiteContent } from "@/lib/types";
import { useState } from "react";
import { About } from "./About";
import { Contact } from "./Contact";
import { Cta } from "./Cta";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Partners } from "./Partners";
import { Reasons } from "./Reasons";
import { Services } from "./Services";
import { SlideIn } from "./SlideIn";
import { Team } from "./Team";

export function LandingPage({ content }: { content: SiteContent }) {
  const [language, setLanguage] = useState<"vi" | "en">("vi");
  return (
    <div className="min-h-screen bg-[#edf2f7] px-0">
      <Header
        phone={content.contact.phone}
        language={language}
        onLanguageChange={setLanguage}
      />
      <main className="w-full bg-white">
        <SlideIn>
          <Hero data={content.hero} language={language} />
        </SlideIn>
        <SlideIn delay={60}>
          <About data={content.about} language={language} />
        </SlideIn>
        <SlideIn>
          <Services data={content.services} language={language} />
        </SlideIn>
        <SlideIn delay={60}>
          <Reasons data={content.reasons} language={language} />
        </SlideIn>
        <SlideIn>
          <Team data={content.team} language={language} />
        </SlideIn>
        <SlideIn delay={60}>
          <Partners data={content.partners} language={language} />
        </SlideIn>
        <SlideIn>
          <Cta data={content.cta} language={language} />
        </SlideIn>
        <SlideIn delay={60}>
          <Contact data={content.contact} language={language} />
        </SlideIn>
      </main>
      <Footer content={content} language={language} />
    </div>
  );
}
