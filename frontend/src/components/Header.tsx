"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";

const menuItems = [
  { label: "Giới thiệu", href: "#gioi-thieu" },
  { label: "Dịch vụ", href: "#dich-vu" },
  { label: "Lý do chọn", href: "#ly-do" },
  { label: "Đội ngũ", href: "#doi-ngu" },
  { label: "Đối tác", href: "#doi-tac" },
  { label: "Liên hệ", href: "#lien-he" },
];

export function Header({ phone }: { phone: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#e1e4ed]">
      <div className="container site-container flex items-center justify-between gap-4 py-2.5">
        <Link
          href="#trang-chu"
          aria-label="Thanh Đức — về đầu trang"
          onClick={() => setMenuOpen(false)}
        >
          <Logo />
        </Link>

        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-4 xl:flex"
        >
          {menuItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[13px] font-semibold text-slate-600 transition-colors hover:text-[#1F4E8C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={`tel:${phone.replace(/\s/g, "")}`}
          className="hidden items-center gap-2 rounded-full bg-[#1F4E8C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#173d70] xl:flex"
        >
          <span aria-hidden>☎</span>
          <span>{phone}</span>
        </a>

        <button
          type="button"
          aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-1.5 rounded-md text-[#1F4E8C] hover:bg-slate-100 xl:hidden"
        >
          <span
            className={`h-0.5 w-5 bg-current transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-5 bg-current transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-5 bg-current transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Điều hướng chính"
          className="border-t border-slate-100 bg-white xl:hidden"
        >
          <div className="container site-container py-2">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-md px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#1F4E8C]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              onClick={() => setMenuOpen(false)}
              className="mx-3 my-2 block rounded-full bg-[#1F4E8C] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Gọi tư vấn: {phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
