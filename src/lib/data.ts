import "server-only";
import { unstable_cache } from "next/cache";
import { db } from "./db";
export type Book = {
  id: number;
  title: string;
  author: string;
  category: string;
  year: number;
  price: string;
  kind: string;
  description: string;
  stock: number;
};
export async function books(
  filters: { q?: string; category?: string; year?: string; kind?: string } = {},
) {
  const sql = db();
  return sql<
    Book[]
  >`SELECT b.*, c.name AS category FROM books b JOIN categories c ON c.id=b.category_id
    WHERE (${filters.q || ""}='' OR b.title ILIKE ${"%" + (filters.q || "") + "%"} OR b.author ILIKE ${"%" + (filters.q || "") + "%"})
    AND (${filters.category || ""}='' OR c.name=${filters.category || ""})
    AND (${filters.year || ""}='' OR b.year::text=${filters.year || ""})
    AND (${filters.kind || ""}='' OR b.kind=${filters.kind || ""}) ORDER BY b.title`;
}
export async function book(id: number) {
  const rows = await db()<
    Book[]
  >`SELECT b.*, c.name AS category FROM books b JOIN categories c ON c.id=b.category_id WHERE b.id=${id}`;
  return rows[0];
}
export async function categories() {
  return db()`SELECT id,name FROM categories ORDER BY name`;
}
export const bestsellers = unstable_cache(
  async () => db()<Book[]>`
 SELECT b.*,c.name AS category, COALESCE(SUM(oi.quantity),0)::int AS sold
 FROM books b JOIN categories c ON c.id=b.category_id
 LEFT JOIN order_items oi ON oi.book_id=b.id
 LEFT JOIN orders o ON o.id=oi.order_id
 WHERE b.kind='book'
 GROUP BY b.id,c.name ORDER BY COALESCE(SUM(CASE WHEN o.created_at > now()-interval '28 days' THEN oi.quantity ELSE 0 END),0) DESC,b.id LIMIT 10
`,
  ["bestsellers-28-days"],
  { revalidate: 300, tags: ["bestsellers"] },
);
export async function spaces() {
  return db()`SELECT s.*, COALESCE((SELECT json_agg(json_build_object('id',r.id,'starts_at',r.starts_at,'ends_at',r.ends_at,'name',u.display_name)) FROM reservations r JOIN users u ON u.id=r.user_id WHERE r.space_id=s.id AND r.cancelled_at IS NULL AND r.ends_at > now()),'[]'::json) AS reservations FROM spaces s ORDER BY s.id`;
}
export async function ensureUser(user: {
  sub: string;
  name?: string;
  email?: string;
}) {
  const rows =
    await db()`INSERT INTO users(auth0_sub,display_name,email) VALUES(${user.sub},${user.name || "Nexus"},${user.email || null}) ON CONFLICT(auth0_sub) DO UPDATE SET display_name=excluded.display_name,email=excluded.email RETURNING id`;
  return rows[0].id as number;
}
