import Link from "next/link";
import { isLocale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { notFound } from "next/navigation";
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = messages[locale];
  return (
    <>
      <section className="hero">
        <h1>{t.headline}</h1>
        <p className="lead">{t.intro}</p>
        <div className="actions">
          <Link className="button" href={`/${locale}/books`}>
            {t.browse}
          </Link>
          <Link className="quiet" href={`/${locale}/spaces`}>
            {t.reserve}
          </Link>
        </div>
      </section>
      <section className="service-grid">
        <article>
          <h2>{t.bookstore}</h2>
          <p>{t.libraryText}</p>
          <Link href={`/${locale}/books`}>{t.browse}</Link>
        </article>
        <article>
          <h2>{t.coworking}</h2>
          <p>{t.coworkText}</p>
          <Link href={`/${locale}/spaces`}>{t.reserve}</Link>
        </article>
      </section>
      <section className="service-row">
        <h2>{t.coffee}</h2>
        <p>{t.soon}</p>
        <h2>{t.events}</h2>
        <p>{t.soon}</p>
      </section>
      <p>
        <Link href={`/${locale}/discover`}>{t.top}</Link>
      </p>
    </>
  );
}
