"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import type { Language } from "@/lib/locale";
import { uiText } from "@/lib/locale";
import { scrollToSection } from "@/lib/scroll";
import { FiMenu, FiPhone, FiX } from "react-icons/fi";

const menuItems = [
  "#gioi-thieu",
  "#dich-vu",
  "#ly-do",
  "#doi-ngu",
  "#doi-tac",
  "#lien-he",
];

export function Header({
  phone,
  language,
  onLanguageChange,
}: {
  phone: string;
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const text = uiText[language];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnOutsideInteraction = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", closeOnOutsideInteraction);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsideInteraction);
  }, [menuOpen]);

  const primaryPhone = phone.split(/[;,]/, 1)[0].trim();
  const cleanPhone = primaryPhone.replace(/\s+/g, "");

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/85 shadow-sm backdrop-blur-md"
          : "border-b border-slate-100 bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="container site-container flex h-16 items-center justify-between gap-4 md:h-18">
        <Link
          href="/"
          aria-label={text.home}
          onClick={(event) => {
            event.preventDefault();
            scrollToSection("trang-chu");
            setMenuOpen(false);
          }}
        >
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-1 rounded-full p-1 xl:flex"
        >
          {menuItems.map((href, index) => (
            <a
              key={href}
              href={href}
              onClick={(event) => {
                event.preventDefault();
                scrollToSection(href.slice(1));
              }}
              className="whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold text-slate-600 transition-all duration-200 hover:bg-white hover:text-[#1F4E8C] hover:shadow-xs"
            >
              {text.nav[index]}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 xl:flex">
          <a
            href={`tel:${cleanPhone}`}
            className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#1F4E8C] to-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#1F4E8C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#1F4E8C]/25 active:translate-y-0"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-200 group-hover:scale-110">
              <FiPhone
                aria-hidden="true"
                className="h-3.5 w-3.5 stroke-[2.2]"
              />
            </span>
            <span>{primaryPhone}</span>
          </a>

          <div
            role="group"
            aria-label="Chọn ngôn ngữ"
            className="flex items-center rounded-full border border-slate-200/90 bg-slate-100/90 p-1 text-xs font-bold"
          >
            {(["vi", "en"] as const).map((value) => {
              const active = language === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => onLanguageChange(value)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 transition-all duration-200 ${
                    active
                      ? "bg-[#1F4E8C] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {value.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          aria-label={menuOpen ? text.menuClose : text.menuOpen}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-[#1F4E8C] transition hover:bg-slate-100 active:scale-95 xl:hidden"
        >
          {menuOpen ? (
            <FiX aria-hidden="true" className="h-5 w-5" />
          ) : (
            <FiMenu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`grid transition-all duration-300 ease-out xl:hidden ${
          menuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            id="mobile-navigation"
            aria-label="Điều hướng chính"
            className="border-t border-slate-100 bg-[#1F4E8C] backdrop-blur-md text-white"
          >
            <div className="container site-container space-y-3 py-4">
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {menuItems.map((href, index) => (
                  <a
                    key={href}
                    href={href}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(href.slice(1));
                      setMenuOpen(false);
                    }}
                    className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-all hover:bg-blue-50/70 hover:text-[#1F4E8C]"
                  >
                    <span>{text.nav[index]}</span>
                  </a>
                ))}
              </div>

              <div className="flex flex-col gap-2.5 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium">
                    {language === "vi" ? "Ngôn ngữ:" : "Language:"}
                  </span>
                  <div
                    role="group"
                    aria-label="Chọn ngôn ngữ"
                    className="flex items-center rounded-full bg-slate-100 p-1 text-xs font-bold"
                  >
                    {(["vi", "en"] as const).map((value) => {
                      const active = language === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => onLanguageChange(value)}
                          className={`cursor-pointer rounded-full px-3.5 py-1.5 transition-all ${
                            active
                              ? "bg-[#1F4E8C] text-white shadow-xs"
                              : "text-slate-600"
                          }`}
                        >
                          {value.toUpperCase()}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <a
                  href={`tel:${cleanPhone}`}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#1F4E8C] to-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-[#1F4E8C]/20 transition active:scale-[0.99]"
                >
                  <FiPhone
                    aria-hidden="true"
                    className="h-4 w-4 stroke-[2.2]"
                  />
                  <span>
                    {text.call} {phone}
                  </span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
