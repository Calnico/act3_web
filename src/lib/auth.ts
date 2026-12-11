import "server-only";
import { Auth0Client } from "@auth0/nextjs-auth0/server";
import { redirect } from "next/navigation";
export const authConfigured = Boolean(
  process.env.AUTH0_DOMAIN &&
  process.env.AUTH0_CLIENT_ID &&
  process.env.AUTH0_CLIENT_SECRET &&
  process.env.AUTH0_SECRET,
);
let client: Auth0Client | undefined;
export function getAuth0() {
  return (client ??= new Auth0Client({
    authorizationParameters: {
      connection: "google-oauth2",
      scope: "openid profile email",
    },
  }));
}
export async function requireUser(locale: string) {
  const session = authConfigured ? await getAuth0().getSession() : null;
  if (!session) redirect(`/${locale}/login`);
  return session.user;
}
