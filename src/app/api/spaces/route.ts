import { apiUser, respond } from "@/lib/api";
import { spaces } from "@/lib/data";
export async function GET() {
  return respond(async () => {
    await apiUser();
    return spaces();
  });
}
