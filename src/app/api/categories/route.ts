import { apiUser, respond } from "@/lib/api";
import { categories } from "@/lib/data";
export async function GET() {
  return respond(async () => {
    await apiUser();
    return categories();
  });
}
