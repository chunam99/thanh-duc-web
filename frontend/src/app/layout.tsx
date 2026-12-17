import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Công ty TNHH Kiểm toán và Tư vấn Thanh Đức",
  description:
    "Dịch vụ kế toán, kiểm toán và tư vấn uy tín tại Việt Nam từ năm 2002.",
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-full font-sans text-neutral-900">{children}</body>
    </html>
  );
}
