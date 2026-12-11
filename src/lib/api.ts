import { NextRequest, NextResponse } from "next/server";
import { getAuth0, authConfigured } from "./auth";
import { ensureUser } from "./data";
export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
  ) {
    super(code);
  }
}
export async function apiUser() {
  const session = authConfigured ? await getAuth0().getSession() : null;
  if (!session) throw new ApiError(401, "unauthorized");
  return ensureUser(session.user);
}
export function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  const expected = new URL(process.env.APP_BASE_URL || req.url).origin;
  if (!origin || origin !== expected) throw new ApiError(403, "forbidden");
}
export async function respond(work: () => Promise<unknown>, status = 200) {
  try {
    return NextResponse.json(
      { data: await work() },
      { status, headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (e) {
    const pg = e as { code?: string };
    const error =
      e instanceof ApiError
        ? e
        : pg.code === "23P01"
          ? new ApiError(409, "conflict")
          : new ApiError(500, "unavailable");
    if (error.status === 500) console.error(e);
    return NextResponse.json(
      { error: error.code },
      { status: error.status, headers: { "Cache-Control": "no-store" } },
    );
  }
}
export async function body(req: NextRequest) {
  try {
    return await req.json();
  } catch {
    throw new ApiError(400, "invalid");
  }
}
export function id(value: string) {
  const n = Number(value);
  if (!Number.isSafeInteger(n) || n < 1) throw new ApiError(400, "invalid");
  return n;
}
