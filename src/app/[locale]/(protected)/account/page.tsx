import { requireUser } from "@/lib/auth";
import { isLocale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { notFound } from "next/navigation";
import { Activity } from "@/components/activity";
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const user = await requireUser(locale);
  return (
    <>
      <h1>{messages[locale].account}</h1>
      <p>{user.name}</p>
      <Activity locale={locale} />
    </>
  );
}
