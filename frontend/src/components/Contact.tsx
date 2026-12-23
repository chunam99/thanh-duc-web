"use client";

import { useState } from "react";
import type { ContactContent } from "@/lib/types";
import { ContentSection } from "./ContentSection";
import type { Language } from "@/lib/locale";
import { localized, uiText } from "@/lib/locale";
import { FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";

export function Contact({
  data,
  language,
}: {
  data: ContactContent;
  language: Language;
}) {
  const [formMessage, setFormMessage] = useState("");

  function submitInquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject =
      language === "en"
        ? `Website inquiry from ${name}`
        : `Yêu cầu tư vấn từ ${name}`;
    const body = [
      `${language === "en" ? "Name" : "Họ tên"}: ${name}`,
      `${language === "en" ? "Email" : "Email"}: ${email}`,
      `${language === "en" ? "Phone" : "Điện thoại"}: ${phone || "-"}`,
      "",
      message,
    ].join("\n");
    setFormMessage(
      language === "en"
        ? "Your email app is opening with the inquiry. Please send the prepared email to complete your request."
        : "Ứng dụng email đang mở với nội dung yêu cầu. Vui lòng gửi email đã soạn để hoàn tất.",
    );
    window.location.href = `mailto:${data.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const fieldClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#1F4E8C] focus:ring-4 focus:ring-blue-100";
  const address = localized(data.address, data.addressEn, language);
  const mapSrc =
    data.mapUrl?.trim() ||
    `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  return (
    <ContentSection
      id="lien-he"
      className="scroll-mt-24 bg-[#f4f7fb]"
      containerClassName="py-16 sm:py-20"
    >
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-[#173d70] sm:text-4xl">
          {localized(data.title, data.titleEn, language)}
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1F4E8C]">
            <FiMapPin aria-hidden="true" className="h-5 w-5 stroke-[1.7]" />
          </span>
          <h3 className="mb-2 font-semibold text-slate-900">
            {uiText[language].address}
          </h3>
          <p className="text-sm leading-6 text-slate-600">
            {localized(data.address, data.addressEn, language)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1F4E8C]">
            <FiMail aria-hidden="true" className="h-5 w-5 stroke-[1.7]" />
          </span>
          <h3 className="mb-2 font-semibold text-slate-900">
            {uiText[language].email}
          </h3>
          <div className="space-y-1.5 text-sm">
            {[data.email, data.emailSecondary].filter((email): email is string => Boolean(email)).map((email) => (
              <a key={email} href={`mailto:${email}`} className="block break-all text-slate-600 hover:text-[#1F4E8C]">
                {email}
              </a>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1F4E8C]">
            <FiPhone aria-hidden="true" className="h-5 w-5 stroke-[1.7]" />
          </span>
          <h3 className="mb-2 font-semibold text-slate-900">
            {uiText[language].phone}
          </h3>
          <div className="space-y-1.5 text-sm">
            {[data.phone, data.phoneSecondary].filter((phone): phone is string => Boolean(phone)).map((phone) => (
              <a key={phone} href={`tel:${phone.replace(/[\s()-]/g, "")}`} className="block text-slate-600 hover:text-[#1F4E8C]">
                {phone}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-2 lg:items-stretch">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6">
            <div>
              <h3 className="font-bold text-[#173d70]">
                {language === "en"
                  ? "Find us on the map"
                  : "Tìm chúng tôi trên bản đồ"}
              </h3>
              <p className="mt-1 text-xs text-slate-500">{address}</p>
            </div>
            <FiMapPin
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-[#1F4E8C]"
            />
          </div>
          <iframe
            title={
              language === "en"
                ? "Thanh Duc office map"
                : "Bản đồ văn phòng Thanh Đức"
            }
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-72 w-full border-0 sm:h-80"
          />
        </section>
        <form
          onSubmit={submitInquiry}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
        >
          <div className="mb-6">
            <h3 className="text-xl font-bold text-[#173d70]">
              {language === "en" ? "Send us an inquiry" : "Gửi yêu cầu tư vấn"}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              {language === "en"
                ? "Fill in the form and we’ll get back to you."
                : "Để lại thông tin, chúng tôi sẽ liên hệ lại với bạn."}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              {language === "en" ? "Full name" : "Họ và tên"}{" "}
              <span className="text-rose-500">*</span>
              <input
                name="name"
                required
                autoComplete="name"
                className={`${fieldClass} mt-1.5`}
                placeholder={language === "en" ? "Your name" : "Nhập họ và tên"}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Email <span className="text-rose-500">*</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                className={`${fieldClass} mt-1.5`}
                placeholder={
                  language === "en" ? "you@example.com" : "email@congty.com"
                }
              />
            </label>
            <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
              {language === "en" ? "Phone number" : "Số điện thoại"}
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                className={`${fieldClass} mt-1.5`}
                placeholder={
                  language === "en" ? "Your phone number" : "Nhập số điện thoại"
                }
              />
            </label>
            <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
              {language === "en" ? "How can we help?" : "Nội dung cần tư vấn"}{" "}
              <span className="text-rose-500">*</span>
              <textarea
                name="message"
                required
                rows={5}
                className={`${fieldClass} mt-1.5 resize-y`}
                placeholder={
                  language === "en"
                    ? "Tell us briefly about your needs..."
                    : "Hãy mô tả ngắn gọn nhu cầu của bạn..."
                }
              />
            </label>
          </div>
          <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1F4E8C] px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-[#173d70]"
            >
              {language === "en" ? "Send inquiry" : "Gửi yêu cầu"}
              <FiSend aria-hidden="true" className="h-4 w-4" />
            </button>
            {formMessage && (
              <p
                role="status"
                className="max-w-xl text-xs leading-5 text-emerald-700"
              >
                {formMessage}
              </p>
            )}
          </div>
        </form>
      </div>
    </ContentSection>
  );
}
