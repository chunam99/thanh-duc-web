import type { ListSection, TeamItem } from "@/lib/types";
import Image from "next/image";
import { ContentSection } from "./ContentSection";

export function Team({ data }: { data: ListSection<TeamItem> }) {
  return (
    <ContentSection id="doi-ngu" className="scroll-mt-24 bg-white" containerClassName="py-16 sm:py-20">
      <div className="mb-10 sm:mb-12">
        <h2 className="text-3xl font-bold text-[#173d70] sm:text-4xl">{data.title}</h2>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {data.items.map((member) => (
          <article key={member.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_8px_28px_rgba(15,45,80,0.05)] transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mx-auto h-28 w-28 overflow-hidden rounded-full border-4 border-blue-50">
              <Image
                src={member.photoUrl}
                alt={member.name}
                width={112}
                height={112}
                sizes="112px"
                unoptimized={!member.photoUrl.startsWith("/")}
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="mt-4 text-center text-[15px] font-semibold text-[#1F4E8C]">
              {member.name}
            </h3>
            <ul className="mt-3 space-y-1 text-left text-[12px] leading-5 text-neutral-700">
              {member.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-1.5">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neutral-800" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </ContentSection>
  );
}
