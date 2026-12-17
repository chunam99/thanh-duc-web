export type Language = "vi" | "en";

export function localized(
  vi: string,
  en: string | undefined,
  language: Language,
) {
  return language === "en" ? en || vi : vi;
}

export const uiText = {
  vi: {
    nav: [
      "Giới thiệu",
      "Dịch vụ",
      "Lý do chọn",
      "Đội ngũ",
      "Đối tác",
      "Liên hệ",
    ],
    consult: "Nhận tư vấn",
    explore: "Khám phá dịch vụ",
    taxId: "MST:",
    office: "Văn phòng:",
    aboutLink: "Kết nối với chúng tôi",
    learnMore: "Tìm hiểu thêm",
    cta: "Liên hệ ngay",
    address: "Địa chỉ",
    email: "Email",
    phone: "Số điện thoại",
    call: "Gọi tư vấn:",
    menuOpen: "Mở menu",
    menuClose: "Đóng menu",
    home: "Thanh Đức — về đầu trang",
    heroTagline: "Vững số liệu, an tâm phát triển",
  },
  en: {
    nav: ["About", "Services", "Why us", "Our team", "Partners", "Contact"],
    consult: "Get a consultation",
    explore: "Explore services",
    taxId: "Tax ID:",
    office: "Office:",
    aboutLink: "Connect with us",
    learnMore: "Learn more",
    cta: "Contact us",
    address: "Address",
    email: "Email",
    phone: "Phone",
    call: "Call us:",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    home: "Thanh Duc — back to top",
    heroTagline: "Clear numbers. Confident growth.",
  },
} as const;
