import type { Language } from "@/lib/locale";
import { localized } from "@/lib/locale";
import type { ListSection, PartnerItem } from "@/lib/types";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { ContentSection } from "./ContentSection";

const AUTO_PLAY_INTERVAL = 3500;

export function Partners({
  data,
  language,
}: {
  data: ListSection<PartnerItem>;
  language: Language;
}) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const items = data.items;
  const shouldLoop = canScroll && items.length > 1;
  const renderedItems = useMemo(
    () => (shouldLoop ? [...items, ...items] : items),
    [items, shouldLoop],
  );

  const getStepSize = useCallback((carousel: HTMLDivElement) => {
    const firstCard = carousel.querySelector<HTMLElement>("[data-carousel-card]");
    if (!firstCard) return carousel.clientWidth * 0.85;
    const gap = parseFloat(getComputedStyle(carousel).columnGap || "16") || 16;
    return firstCard.offsetWidth + gap;
  }, []);

  const updateCarousel = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel || items.length === 0) return;

    const step = getStepSize(carousel);
    const singleSetWidth = step * items.length;
    const isOverflowing = singleSetWidth - carousel.clientWidth > 2;
    setCanScroll(isOverflowing);
    if (!isOverflowing) {
      setActiveIndex(0);
      return;
    }

    if (shouldLoop && carousel.scrollLeft >= singleSetWidth - 1) {
      const previousBehavior = carousel.style.scrollBehavior;
      carousel.style.scrollBehavior = "auto";
      carousel.scrollLeft -= singleSetWidth;
      carousel.style.scrollBehavior = previousBehavior;
    } else if (shouldLoop && carousel.scrollLeft < 0) {
      const previousBehavior = carousel.style.scrollBehavior;
      carousel.style.scrollBehavior = "auto";
      carousel.scrollLeft += singleSetWidth;
      carousel.style.scrollBehavior = previousBehavior;
    }

    const currentIndex = Math.round(carousel.scrollLeft / step) % items.length;
    setActiveIndex((currentIndex + items.length) % items.length);
  }, [getStepSize, items.length, shouldLoop]);

  useEffect(() => {
    updateCarousel();
    window.addEventListener("resize", updateCarousel);
    return () => window.removeEventListener("resize", updateCarousel);
  }, [updateCarousel]);

  const scrollCarousel = useCallback(
    (direction: -1 | 1) => {
      const carousel = carouselRef.current;
      if (!carousel || !canScroll) return;
      const step = getStepSize(carousel);
      const singleSetWidth = step * items.length;

      if (shouldLoop) {
        if (direction === 1 && carousel.scrollLeft >= singleSetWidth - step) {
          carousel.scrollBy({ left: step, behavior: "smooth" });
          return;
        }
        if (direction === -1 && carousel.scrollLeft <= 2) {
          const previousBehavior = carousel.style.scrollBehavior;
          carousel.style.scrollBehavior = "auto";
          carousel.scrollLeft += singleSetWidth;
          carousel.style.scrollBehavior = previousBehavior;
          carousel.scrollBy({ left: -step, behavior: "smooth" });
          return;
        }
        carousel.scrollBy({ left: direction * step, behavior: "smooth" });
        return;
      }

      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      if (direction === 1 && carousel.scrollLeft >= maxScroll - 2) {
        carousel.scrollTo({ left: 0, behavior: "smooth" });
      } else if (direction === -1 && carousel.scrollLeft <= 2) {
        carousel.scrollTo({ left: maxScroll, behavior: "smooth" });
      } else {
        carousel.scrollBy({ left: direction * step, behavior: "smooth" });
      }
    },
    [canScroll, getStepSize, items.length, shouldLoop],
  );

  useEffect(() => {
    const handleVisibilityChange = () => setIsPaused(document.hidden);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (!canScroll || isPaused) return;
    const timer = window.setInterval(() => scrollCarousel(1), AUTO_PLAY_INTERVAL);
    return () => window.clearInterval(timer);
  }, [canScroll, isPaused, scrollCarousel]);

  function scrollToItem(index: number) {
    const carousel = carouselRef.current;
    if (!carousel || !canScroll) return;
    carousel.scrollTo({ left: getStepSize(carousel) * index, behavior: "smooth" });
  }

  return (
    <ContentSection
      id="doi-tac"
      className="scroll-mt-24 bg-[#f4f7fb]"
      containerClassName="py-16 sm:py-20"
    >
      <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
        <h2 className="text-3xl font-bold text-[#173d70] sm:text-4xl">
          {localized(data.title, data.titleEn, language)}
        </h2>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button
            type="button"
            aria-label={language === "en" ? "Previous partners" : "Đối tác trước"}
            disabled={!canScroll}
            onClick={() => scrollCarousel(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#1F4E8C] transition hover:border-[#1F4E8C] hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <FiChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label={language === "en" ? "Next partners" : "Đối tác tiếp theo"}
            disabled={!canScroll}
            onClick={() => scrollCarousel(1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#1F4E8C] transition hover:border-[#1F4E8C] hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <FiChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={carouselRef}
        onScroll={updateCarousel}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        role="region"
        aria-roledescription="carousel"
        aria-label={localized(data.title, data.titleEn, language)}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        {renderedItems.map((partner, index) => (
          <article
            key={`${partner.id}-${index}`}
            data-carousel-card
            className="flex min-h-24 w-[84%] shrink-0 snap-start items-center gap-4 rounded-xl border border-slate-100 bg-white px-4 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:w-[calc((100%-1rem)/2)] sm:px-5 lg:w-[calc((100%-2rem)/3)]"
          >
            {partner.logoUrl && (
              <Image
                src={partner.logoUrl}
                alt={localized(partner.name, partner.nameEn, language)}
                width={144}
                height={72}
                sizes="(max-width: 640px) 96px, 120px"
                unoptimized={!partner.logoUrl.startsWith("/")}
                className="h-14 w-24 shrink-0 object-contain"
              />
            )}
            <p className="text-sm font-semibold text-slate-700">
              {localized(partner.name, partner.nameEn, language)}
            </p>
          </article>
        ))}
      </div>

      {canScroll && items.length > 1 && (
        <div
          className="mt-5 flex items-center justify-center gap-2"
          role="group"
          aria-label={language === "en" ? "Choose a partner" : "Chọn đối tác"}
        >
          {items.map((partner, index) => (
            <button
              key={partner.id}
              type="button"
              aria-label={language === "en" ? `Go to ${localized(partner.name, partner.nameEn, language)}` : `Đến ${partner.name}`}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => scrollToItem(index)}
              className={`h-2 rounded-full transition-all duration-300 ${activeIndex === index ? "w-6 bg-[#1F4E8C]" : "w-2 bg-slate-300 hover:bg-slate-400"}`}
            />
          ))}
        </div>
      )}
    </ContentSection>
  );
}
