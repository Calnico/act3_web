import { book } from "@/lib/data";
import { isLocale, currency } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { requireUser } from "@/lib/auth";
import { notFound } from "next/navigation";
import { OperationForm } from "@/components/operation-form";
import { categoryLabel, bookDescription } from "@/lib/content";
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  if (!isLocale(locale) || !/^\d+$/.test(id)) notFound();
  await requireUser(locale);
  const b = await book(Number(id));
  if (!b) notFound();
  const t = messages[locale];
  return (
    <>
      <h1>{b.title}</h1>
      <div className="detail-layout">
        <div className={`book-cover cover-${b.id % 4}`}>
          <strong>{b.title}</strong>
          <span>{b.author}</span>
        </div>
        <section>
          <p>
            {t.author}: {b.author}
          </p>
          <p>
            {categoryLabel(b.category, locale)} / {b.year}
          </p>
          <p>{bookDescription(b.id, b.description, locale)}</p>
          <p className="price">{currency(Number(b.price), locale)}</p>
          <p>
            {t.stock}: {b.stock}
          </p>
          <OperationForm locale={locale} bookId={b.id} stock={b.stock} />
        </section>
      </div>
    </>
  );
}
