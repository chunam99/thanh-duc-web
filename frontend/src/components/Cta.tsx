import type { CtaContent } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { ContentSection } from "./ContentSection";
import type { Language } from "@/lib/locale";
import { localized, uiText } from "@/lib/locale";
import { FiArrowRight } from "react-icons/fi";

export function Cta({
  data,
  language,
}: {
  data: CtaContent;
  language: Language;
}) {
  return (
    <ContentSection className="bg-white" containerClassName="py-10 sm:py-14">
      <div className="relative isolate overflow-hidden rounded-3xl bg-[#173d70] px-7 py-10 text-white shadow-xl shadow-blue-950/15 sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14">
        <Image
          src={data.imageUrl}
          alt=""
          fill
          sizes="100vw"
          unoptimized={!data.imageUrl.startsWith("/")}
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#173d70]/95 via-[#173d70]/90 to-[#173d70]/75" />
        <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-36 border-white/6" />
        <div className="relative max-w-2xl">
          <h2 className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            {localized(data.headline, data.headlineEn, language)}
          </h2>
        </div>
        <Link
          href="#lien-he"
          className="relative mt-7 inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-white px-7 text-sm font-bold text-[#1F4E8C] transition hover:-translate-y-0.5 hover:bg-blue-50 lg:mt-0"
        >
          {uiText[language].cta}{" "}
          <FiArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </ContentSection>
  );
}
