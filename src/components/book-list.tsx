import Link from "next/link";
import { Book } from "@/lib/data";
import { Locale, currency } from "@/lib/locales";
import { messages } from "@/lib/messages";
export function BookList({ books, locale }: { books: Book[]; locale: Locale }) {
  const t = messages[locale];
  return (
    <div className="book-grid">
      {books.map((b, i) => (
        <article className="book" key={b.id}>
          <Link
            className={`book-cover cover-${b.id % 4}`}
            href={`/${locale}/books/${b.id}`}
          >
            <span>{String(i + 1).padStart(2, "0")}</span>
            <strong>{b.title}</strong>
            <span>{b.author}</span>
          </Link>
          <p className="muted">
            {b.kind === "book" ? t.book : t.magazine} / {b.year}
          </p>
          <h3>
            <Link href={`/${locale}/books/${b.id}`}>{b.title}</Link>
          </h3>
          <p>{b.author}</p>
          <strong>{currency(Number(b.price), locale)}</strong>
        </article>
      ))}
    </div>
  );
}
