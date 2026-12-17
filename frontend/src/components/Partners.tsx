import type { Language } from "@/lib/locale";
import { localized } from "@/lib/locale";
import type { ListSection, PartnerItem } from "@/lib/types";
import Image from "next/image";
import { ContentSection } from "./ContentSection";
import { PartnerGlyph } from "./icons";

export function Partners({
  data,
  language,
}: {
  data: ListSection<PartnerItem>;
  language: Language;
}) {
  return (
    <ContentSection
      id="doi-tac"
      className="scroll-mt-24 bg-[#f4f7fb]"
      containerClassName="py-16 sm:py-20"
    >
      <div className="mb-10 sm:mb-12">
        <h2 className="text-3xl font-bold text-[#173d70] sm:text-4xl">
          {localized(data.title, data.titleEn, language)}
        </h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {data.items.map((partner) => (
          <article
            key={partner.id}
            className="flex min-h-20 items-center gap-4 rounded-xl border border-slate-100 bg-white px-5 py-4 shadow-sm"
          >
            {partner.logoUrl ? (
              <Image
                src={partner.logoUrl}
                alt={localized(partner.name, partner.nameEn, language)}
                width={64}
                height={40}
                unoptimized={!partner.logoUrl.startsWith("/")}
                className="h-10 w-16 object-contain"
              />
            ) : (
              <PartnerGlyph name={partner.icon} />
            )}
            <p className="text-sm font-semibold text-slate-700">
              {localized(partner.name, partner.nameEn, language)}
            </p>
          </article>
        ))}
      </div>
    </ContentSection>
  );
}
