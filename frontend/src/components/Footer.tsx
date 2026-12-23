import type { SiteContent } from "@/lib/types";
import type { Language } from "@/lib/locale";
import { localized, uiText } from "@/lib/locale";
import { scrollToSection } from "@/lib/scroll";
import { FiArrowUpRight, FiMail, FiPhone } from "react-icons/fi";

const sectionLinks = [
  { href: "#gioi-thieu", index: 0 },
  { href: "#dich-vu", index: 1 },
  { href: "#ly-do", index: 2 },
  { href: "#doi-ngu", index: 3 },
  { href: "#doi-tac", index: 4 },
];

export function Footer({
  content,
  language,
}: {
  content: SiteContent;
  language: Language;
}) {
  const text = uiText[language];

  return (
    <footer className="bg-[#14264b] text-white">
      <div className="container site-container grid gap-10 py-12 sm:py-14 lg:grid-cols-[1.4fr_0.8fr_1fr] lg:gap-14">
        <div>
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection("trang-chu");
            }}
            className="inline-flex items-center gap-2 text-sm font-bold tracking-wide"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-sm">
              TD
            </span>
            {localized(
              content.hero.companyName,
              content.hero.companyNameEn,
              language,
            )}
          </a>
          <p className="mt-4 max-w-md text-sm leading-6 text-blue-100/75">
            {localized(
              content.hero.description,
              content.hero.descriptionEn,
              language,
            )}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold">
            {language === "en" ? "Quick links" : "Liên kết nhanh"}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {sectionLinks.map(({ href, index }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(href.slice(1));
                  }}
                  className="text-sm text-blue-100/75 transition hover:text-white"
                >
                  {text.nav[index]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold">
            {language === "en" ? "Contact" : "Liên hệ"}
          </h2>
          <div className="mt-4 space-y-3 text-sm text-blue-100/75">
            {[content.contact.phone, content.contact.phoneSecondary].filter((phone): phone is string => Boolean(phone)).map((phone, index) => (
              <a key={phone} href={`tel:${phone.replace(/[\s()-]/g, "")}`} className="flex items-center gap-2.5 hover:text-white">
                {index === 0 && <FiPhone aria-hidden="true" className="h-4 w-4 shrink-0" />}
                {index > 0 && <span className="w-4 shrink-0" />}
                {phone}
              </a>
            ))}
            {[content.contact.email, content.contact.emailSecondary].filter((email): email is string => Boolean(email)).map((email, index) => (
              <a key={email} href={`mailto:${email}`} className="flex items-center gap-2.5 break-all hover:text-white">
                {index === 0 && <FiMail aria-hidden="true" className="h-4 w-4 shrink-0" />}
                {index > 0 && <span className="w-4 shrink-0" />}
                {email}
              </a>
            ))}
            <a
              href="#lien-he"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("lien-he");
              }}
              className="inline-flex items-center gap-1 pt-1 font-semibold text-white"
            >
              {language === "en" ? "Send an inquiry" : "Gửi yêu cầu tư vấn"}
              <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container site-container flex flex-col gap-2 py-4 text-xs text-blue-100/55 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()}{" "}
            {localized(
              content.hero.companyName,
              content.hero.companyNameEn,
              language,
            )}
            .
          </span>
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection("trang-chu");
            }}
            className="inline-flex items-center gap-1 hover:text-white"
          >
            {language === "en" ? "Back to top" : "Về đầu trang"}
            <FiArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
