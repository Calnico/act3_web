import { books, bestsellers, categories } from "@/lib/data";
import { isLocale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { BookList } from "@/components/book-list";
import { requireUser } from "@/lib/auth";
import { categoryLabel } from "@/lib/content";
import { notFound } from "next/navigation";
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    q?: string;
    category?: string;
    year?: string;
    kind?: string;
  }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  await requireUser(locale);
  const t = messages[locale];
  const f = await searchParams;
  const [items, cats, top] = await Promise.all([
    books(f),
    categories(),
    bestsellers(),
  ]);
  return (
    <>
      <h1>{t.bookstore}</h1>
      <div className="catalog-layout">
        <aside>
          <form>
            <details open>
              <summary>{t.category}</summary>
              <label>
                {t.category}
                <select name="category" defaultValue={f.category}>
                  <option value="">{t.all}</option>
                  {cats.map((c) => (
                    <option key={c.id} value={c.name}>
                      {categoryLabel(c.name, locale)}
                    </option>
                  ))}
                </select>
              </label>
            </details>
            <label>
              {t.search}
              <input name="q" defaultValue={f.q} />
            </label>
            <label>
              {t.year}
              <input
                name="year"
                type="number"
                min="1400"
                max="2200"
                defaultValue={f.year}
              />
            </label>
            <label>
              {t.type}
              <select name="kind" defaultValue={f.kind}>
                <option value="">{t.all}</option>
                <option value="book">{t.book}</option>
                <option value="magazine">{t.magazine}</option>
              </select>
            </label>
            <button>{t.filter}</button>
          </form>
        </aside>
        <div>
          {!Object.values(f).some(Boolean) && (
            <>
              <h2>{t.top}</h2>
              <p>{t.topText}</p>
              <BookList books={top} locale={locale} />
            </>
          )}
          <h2>{t.catalog}</h2>
          {items.length ? (
            <BookList books={items} locale={locale} />
          ) : (
            <p>{t.empty}</p>
          )}
        </div>
      </div>
    </>
  );
}
