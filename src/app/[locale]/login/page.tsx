import { isLocale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { authConfigured } from "@/lib/auth";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = messages[locale];
  return (
    <section className="login-panel">
      <h1>{t.login}</h1>
      <p className="lead">{t.loginText}</p>
      <p>{t.protected}</p>
      {authConfigured ? (
        <a className="button" href={`/auth/login?returnTo=/${locale}/books`}>
          {t.google}
        </a>
      ) : (
        <p className="notice">{t.setup}</p>
      )}
    </section>
  );
}
