import type { ListSection, ServiceItem } from "@/lib/types";
import { ServiceIcon } from "./icons";
import { ContentSection } from "./ContentSection";

export function Services({ data }: { data: ListSection<ServiceItem> }) {
  return (
    <ContentSection id="dich-vu" className="scroll-mt-24 bg-[#f4f7fb]" containerClassName="py-16 sm:py-20">
      <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
        <h2 className="text-3xl font-bold text-[#173d70] sm:text-4xl">{data.title}</h2>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {data.items.map((item) => (
          <article key={item.id} className="group flex flex-col items-start rounded-2xl border border-slate-100 bg-white p-6 text-left shadow-[0_8px_28px_rgba(15,45,80,0.05)] transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-lg sm:p-7">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 transition group-hover:bg-blue-100">
              <ServiceIcon name={item.icon} />
            </span>
            <p className="mt-5 text-[11px] font-bold tracking-[0.14em] text-[#1F4E8C]">
              {item.label}
            </p>
            <h3 className="mt-2 text-lg font-semibold leading-snug text-slate-800">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {item.description}
            </p>
            <a href="#lien-he" aria-label={`Tìm hiểu về ${item.title}`} className="mt-auto pt-5 text-sm font-semibold text-[#1F4E8C]">Tìm hiểu thêm <span aria-hidden>→</span></a>
          </article>
        ))}
      </div>
    </ContentSection>
  );
}
