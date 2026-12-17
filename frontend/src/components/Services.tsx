import type { Language } from "@/lib/locale";
import { localized, uiText } from "@/lib/locale";
import type { ListSection, ServiceItem } from "@/lib/types";
import { FiArrowRight } from "react-icons/fi";
import { ContentSection } from "./ContentSection";
import { ServiceIcon } from "./icons";

export function Services({
  data,
  language,
}: {
  data: ListSection<ServiceItem>;
  language: Language;
}) {
  return (
    <ContentSection
      id="dich-vu"
      className="scroll-mt-24 bg-[#f4f7fb]"
      containerClassName="py-16 sm:py-20"
    >
      <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
        <h2 className="text-3xl font-bold text-[#173d70] sm:text-4xl">
          {localized(data.title, data.titleEn, language)}
        </h2>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {data.items.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col items-start rounded-2xl border border-slate-100 bg-white p-6 text-left shadow-[0_8px_28px_rgba(15,45,80,0.05)] transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-lg sm:p-7"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 transition group-hover:bg-blue-100">
              <ServiceIcon name={item.icon} />
            </span>
            <p className="mt-5 text-[11px] font-bold tracking-[0.14em] text-[#1F4E8C]">
              {localized(item.label, item.labelEn, language)}
            </p>
            <h3 className="mt-2 text-lg font-semibold leading-snug text-slate-800">
              {localized(item.title, item.titleEn, language)}
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {localized(item.description, item.descriptionEn, language)}
            </p>
            <a
              href="#lien-he"
              aria-label={`${uiText[language].learnMore}: ${localized(item.title, item.titleEn, language)}`}
              className="mt-auto inline-flex items-center pt-5 text-sm font-semibold text-[#1F4E8C]"
            >
              {uiText[language].learnMore}{" "}
              <FiArrowRight aria-hidden="true" className="ml-1 h-4 w-4" />
            </a>
          </article>
        ))}
      </div>
    </ContentSection>
  );
}
