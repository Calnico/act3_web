import { NextRequest } from "next/server";
import { apiUser, respond } from "@/lib/api";
import { books } from "@/lib/data";
export async function GET(req: NextRequest) {
  return respond(async () => {
    await apiUser();
    const p = req.nextUrl.searchParams;
    return books({
      q: p.get("q") || "",
      category: p.get("category") || "",
      year: p.get("year") || "",
      kind: p.get("kind") || "",
    });
  });
}
