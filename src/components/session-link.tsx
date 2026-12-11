"use client";

import Link from "next/link";
import { useUser } from "@auth0/nextjs-auth0/client";
import { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

export function SessionLink({
  locale,
  logoutOnly = false,
}: {
  locale: Locale;
  logoutOnly?: boolean;
}) {
  const { user, isLoading } = useUser();
  const t = messages[locale];

  if (isLoading) {
    return logoutOnly ? null : (
      <span className="quiet" role="status">{t.loading}</span>
    );
  }

  if (user) {
    return <a className="quiet" href="/auth/logout">{t.logout}</a>;
  }

  return logoutOnly ? null : (
    <Link className="quiet" href={`/${locale}/login`}>{t.login}</Link>
  );
}
