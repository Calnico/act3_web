"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, languageNames, Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const suffix = pathname.split("/").slice(2).join("/");
  return (
    <nav className="shell languages" aria-label={messages[locale].language}>
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${suffix ? "/" + suffix : ""}`}
          hrefLang={l}
          aria-current={l === locale ? "page" : undefined}
        >
          {languageNames[l]}
        </Link>
      ))}
    </nav>
  );
}
