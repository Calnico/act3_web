import { apiUser, respond, id, ApiError } from "@/lib/api";
import { spaces } from "@/lib/data";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  return respond(async () => {
    await apiUser();
    const key = id((await params).id);
    const value = (await spaces()).find((s) => s.id === key);
    if (!value) throw new ApiError(404, "not_found");
    return value;
  });
}
