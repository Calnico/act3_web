import { NextRequest } from "next/server";
import { apiUser, respond, sameOrigin, id, ApiError } from "@/lib/api";
import { db } from "@/lib/db";
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  return respond(async () => {
    sameOrigin(req);
    const user = await apiUser();
    const rows =
      await db()`UPDATE reservations SET cancelled_at=now() WHERE id=${id((await params).id)} AND user_id=${user} AND cancelled_at IS NULL AND starts_at>now() RETURNING id`;
    if (!rows.length) throw new ApiError(404, "not_found");
    return rows[0];
  });
}
