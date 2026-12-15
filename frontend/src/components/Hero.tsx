import type { HeroContent } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { ContentSection } from "./ContentSection";

export function Hero({ data }: { data: HeroContent }) {
  return (
    <ContentSection
      id="trang-chu"
      className="scroll-mt-24 bg-linear-to-br from-[#f4f8fd] via-white to-[#edf4fb]"
      containerClassName="py-12 sm:py-16 lg:py-20"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
        <div className="relative z-10">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d7e4f3] bg-white px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-[#1F4E8C] shadow-sm sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {data.eyebrow}
          </p>
          <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#173d70] sm:text-4xl lg:text-[46px]">
            {data.companyName}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            {data.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#lien-he"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1F4E8C] px-7 text-sm font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-[#173d70]"
            >
              Nhận tư vấn
            </Link>
            <Link
              href="#dich-vu"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-7 text-sm font-semibold text-[#1F4E8C] transition hover:border-[#1F4E8C] hover:bg-blue-50"
            >
              Khám phá dịch vụ{" "}
              <span className="ml-2" aria-hidden>
                →
              </span>
            </Link>
          </div>
          <div className="mt-8 flex flex-col gap-2 border-t border-slate-200 pt-5 text-sm text-slate-500 sm:flex-row sm:gap-8">
            <span>
              <strong className="font-semibold text-slate-700">MST:</strong>{" "}
              {data.taxId}
            </span>
            <span>
              <strong className="font-semibold text-slate-700">
                Văn phòng:
              </strong>{" "}
              {data.address}
            </span>
          </div>
        </div>
        <div className="relative mx-auto h-75 w-full max-w-xl lg:max-w-none sm:h-100 lg:h-120">
          <Image
            src={data.imageUrl}
            alt={data.companyName}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            unoptimized={!data.imageUrl.startsWith("/")}
            className="rounded-[28px] object-cover shadow-2xl shadow-[#193b61]/20"
          />
          <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-white/70 bg-white/95 p-5 shadow-xl backdrop-blur sm:bottom-7 sm:-left-8 sm:right-8 sm:p-6">
            <p className="text-xs font-bold tracking-[0.16em] text-[#1F4E8C]">
              THANH ĐỨC
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-800 sm:text-xl">
              Vững số liệu, an tâm phát triển
            </p>
          </div>
        </div>
      </div>
    </ContentSection>
  );
}
