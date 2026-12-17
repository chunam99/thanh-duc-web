import type { AboutContent } from "@/lib/types";
import Image from "next/image";
import { ContentSection } from "./ContentSection";
import type { Language } from "@/lib/locale";
import { localized, uiText } from "@/lib/locale";
import { FiArrowRight } from "react-icons/fi";

export function About({
  data,
  language,
}: {
  data: AboutContent;
  language: Language;
}) {
  return (
    <ContentSection
      id="gioi-thieu"
      className="scroll-mt-24 bg-white"
      containerClassName="py-16 sm:py-20"
    >
      <div className="grid items-center gap-10 md:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="relative h-64 w-full sm:h-80">
          <Image
            src={data.imageUrl}
            alt={language === "en" ? "Thanh Duc team" : "Đội ngũ Thanh Đức"}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized={!data.imageUrl.startsWith("/")}
            className="rounded-3xl object-cover shadow-xl shadow-slate-900/10"
          />
        </div>
        <div className="pt-2 md:py-4">
          <h2 className="mb-5 text-3xl font-bold leading-tight text-[#173d70] sm:text-4xl">
            {localized(data.title, data.titleEn, language)}
          </h2>
          <p className="text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8">
            {localized(data.body, data.bodyEn, language)}
          </p>
          <a
            href="#lien-he"
            className="mt-6 inline-flex items-center font-semibold text-[#1F4E8C] hover:text-[#173d70]"
          >
            {uiText[language].aboutLink}{" "}
            <FiArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
          </a>
        </div>
      </div>
    </ContentSection>
  );
}
