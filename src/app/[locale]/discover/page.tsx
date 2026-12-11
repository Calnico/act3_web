import { bestsellers } from "@/lib/data";
import { isLocale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { BookList } from "@/components/book-list";
import { notFound } from "next/navigation";
export const revalidate = 300;
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = messages[locale];
  const items = process.env.DATABASE_URL ? await bestsellers() : [];
  return (
    <>
      <h1>{t.top}</h1>
      <p className="lead">{t.topText}</p>
      {items.length ? (
        <BookList books={items} locale={locale} />
      ) : (
        <p className="notice">{t.setup}</p>
      )}
    </>
  );
}
