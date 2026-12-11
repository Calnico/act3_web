import Link from "next/link";
import { spaces } from "@/lib/data";
import { isLocale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { requireUser } from "@/lib/auth";
import { notFound } from "next/navigation";
import { LocalTime } from '@/components/local-time';
import { AvailabilityRefresh } from '@/components/availability-refresh';
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  await requireUser(locale);
  const t = messages[locale];
  const items = await spaces();
  return (
    <>
      <h1>{t.coworking}</h1>
      <AvailabilityRefresh/>
      <p className="lead">{t.coworkText}</p>
      <div className="space-list">
        {items.map((s) => {
          const occupied = s.reservations.find(
            (r: { starts_at: string; ends_at: string; name:string }) =>
              Date.parse(r.starts_at) <= Date.now() &&
              Date.parse(r.ends_at) > Date.now(),
          );
          return (
            <article key={s.id}>
              <span className="index">{String(s.id).padStart(2, "0")}</span>
              <div>
                <h2>
                  <Link href={`/${locale}/spaces/${s.id}`}>{s.name}</Link>
                </h2>
                <p>
                  {t.capacity}: {s.capacity} {t.people}
                </p>
                {occupied&&<p>{occupied.name}<br/>{t.start}: <LocalTime value={occupied.starts_at} locale={locale}/><br/>{t.end}: <LocalTime value={occupied.ends_at} locale={locale}/></p>}
              </div>
              <span className={occupied ? "tag" : "muted"}>
                {occupied ? t.occupied : t.available}
              </span>
              <Link href={`/${locale}/spaces/${s.id}`}>{t.detail}</Link>
            </article>
          );
        })}
      </div>
    </>
  );
}
