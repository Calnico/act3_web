import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { apiUser, respond, sameOrigin, body, ApiError } from "@/lib/api";
import { db } from "@/lib/db";
import { purchaseSchema } from "@/lib/validation";
export async function GET() {
  return respond(async () => {
    const user = await apiUser();
    return db()`SELECT o.id,o.created_at,b.title,oi.quantity,oi.unit_price FROM orders o JOIN order_items oi ON oi.order_id=o.id JOIN books b ON b.id=oi.book_id WHERE o.user_id=${user} ORDER BY o.created_at DESC`;
  });
}
export async function POST(req: NextRequest) {
  return respond(async () => {
    sameOrigin(req);
    const user = await apiUser();
    const parsed = purchaseSchema.safeParse(await body(req));
    if (!parsed.success) throw new ApiError(400, "invalid");
    const { bookId, quantity } = parsed.data;
    const order = await db().begin(async (sql) => {
      const rows =
        await sql`UPDATE books SET stock=stock-${quantity} WHERE id=${bookId} AND stock>=${quantity} RETURNING price`;
      if (!rows.length) throw new ApiError(409, "conflict");
      const orders =
        await sql`INSERT INTO orders(user_id) VALUES(${user}) RETURNING id`;
      await sql`INSERT INTO order_items(order_id,book_id,quantity,unit_price) VALUES(${orders[0].id},${bookId},${quantity},${rows[0].price})`;
      return { id: orders[0].id };
    });
    revalidateTag("bestsellers", "max");
    return order;
  }, 201);
}
