import { NextRequest } from "next/server";
import { apiUser, respond, sameOrigin, body, ApiError } from "@/lib/api";
import { db } from "@/lib/db";
import { reservationSchema } from "@/lib/validation";
export async function GET() {
  return respond(async () => {
    const user = await apiUser();
    return db()`SELECT r.*,s.name FROM reservations r JOIN spaces s ON s.id=r.space_id WHERE r.user_id=${user} ORDER BY r.starts_at DESC`;
  });
}
export async function POST(req: NextRequest) {
  return respond(async () => {
    sameOrigin(req);
    const user = await apiUser();
    const parsed = reservationSchema.safeParse(await body(req));
    if (!parsed.success) throw new ApiError(400, "invalid");
    const v = parsed.data;
    const s = await db()`SELECT id FROM spaces WHERE id=${v.spaceId}`;
    if (!s.length) throw new ApiError(404, "not_found");
    return (
      await db()`INSERT INTO reservations(user_id,space_id,starts_at,ends_at) VALUES(${user},${v.spaceId},${v.startsAt},${v.endsAt}) RETURNING *`
    )[0];
  }, 201);
}
