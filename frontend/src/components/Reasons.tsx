import type { ListSection, ReasonItem } from "@/lib/types";
import { ReasonIcon } from "./icons";
import { ContentSection } from "./ContentSection";

export function Reasons({ data }: { data: ListSection<ReasonItem> }) {
  return (
    <ContentSection id="ly-do" className="scroll-mt-24 bg-[#173d70] text-white" containerClassName="py-16 sm:py-20">
      <div className="mb-10 max-w-2xl sm:mb-12">
        <h2 className="text-3xl font-bold sm:text-4xl">{data.title}</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.items.map((item) => (
          <article key={item.id} className="rounded-2xl border border-white/10 bg-white/[0.07] p-5 sm:p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#1F4E8C]">
              <ReasonIcon name={item.icon} />
            </span>
            <div className="mt-5">
              <h3 className="text-base font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-blue-100">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </ContentSection>
  );
}
