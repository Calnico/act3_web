import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { LanguageSwitcher } from "@/components/language-switcher";
import { SessionLink } from "@/components/session-link";
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = messages[locale];
  return (
    <html lang={locale}>
      <body>
        <a className="skip" href="#main">
          {t.skip}
        </a>
        <header className="shell topbar">
          <Link className="wordmark" href={`/${locale}`}>
            Nexus<span>{t.university}</span>
          </Link>
          <nav aria-label={t.home}>
            <Link href={`/${locale}/books`}>{t.bookstore}</Link>
            <Link href={`/${locale}/spaces`}>{t.coworking}</Link>
            <Link href={`/${locale}/account`}>{t.account}</Link>
          </nav>
          <SessionLink locale={locale} />
        </header>
        <LanguageSwitcher locale={locale} />
        <main id="main" className="shell">
          {children}
        </main>
        <footer className="shell footer">
          <strong>Nexus</strong>
          <p>{t.sample}</p>
          <SessionLink locale={locale} logoutOnly />
        </footer>
      </body>
    </html>
  );
}
