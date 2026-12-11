import { apiUser, respond, id, ApiError } from "@/lib/api";
import { book } from "@/lib/data";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  return respond(async () => {
    await apiUser();
    const value = await book(id((await params).id));
    if (!value) throw new ApiError(404, "not_found");
    return value;
  });
}
