import type { ContactContent } from "@/lib/types";
import { ContentSection } from "./ContentSection";

export function Contact({ data }: { data: ContactContent }) {
  return (
    <ContentSection id="lien-he" className="scroll-mt-24 bg-[#f4f7fb]" containerClassName="py-16 sm:py-20">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-[#173d70] sm:text-4xl">{data.title}</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-lg text-[#1F4E8C]" aria-hidden>⌖</span>
          <h3 className="mb-2 font-semibold text-slate-900">Địa chỉ</h3>
          <p className="text-sm leading-6 text-slate-600">
            {data.address}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-lg text-[#1F4E8C]" aria-hidden>✉</span>
          <h3 className="mb-2 font-semibold text-slate-900">Email</h3>
          <a
            href={`mailto:${data.email}`}
            className="break-all text-sm text-slate-600 hover:text-[#1F4E8C]"
          >
            {data.email}
          </a>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-lg text-[#1F4E8C]" aria-hidden>☎</span>
          <h3 className="mb-2 font-semibold text-slate-900">Số điện thoại</h3>
          <a
            href={`tel:${data.phone.replace(/\s/g, "")}`}
            className="text-sm text-slate-600 hover:text-[#1F4E8C]"
          >
            {data.phone}
          </a>
        </div>
      </div>
    </ContentSection>
  );
}
