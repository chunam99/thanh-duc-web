import type { AboutContent } from "@/lib/types";
import { ContentSection } from "./ContentSection";

export function About({ data }: { data: AboutContent }) {
  return (
    <ContentSection id="gioi-thieu" className="scroll-mt-24 bg-white" containerClassName="py-16 sm:py-20">
      <div className="grid items-center gap-10 md:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.imageUrl}
            alt="Đội ngũ Thanh Đức"
            className="h-64 w-full rounded-3xl object-cover shadow-xl shadow-slate-900/10 sm:h-80"
          />
        </div>
        <div className="pt-2 md:py-4">
          <h2 className="mb-5 text-3xl font-bold leading-tight text-[#173d70] sm:text-4xl">{data.title}</h2>
          <p className="text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8">{data.body}</p>
          <a href="#lien-he" className="mt-6 inline-flex items-center font-semibold text-[#1F4E8C] hover:text-[#173d70]">
            Kết nối với chúng tôi <span className="ml-2" aria-hidden>→</span>
          </a>
        </div>
      </div>
    </ContentSection>
  );
}
