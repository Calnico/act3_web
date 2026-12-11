import { spaces } from "@/lib/data";
import { isLocale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { requireUser } from "@/lib/auth";
import { notFound } from "next/navigation";
import { OperationForm } from "@/components/operation-form";
import { LocalTime } from "@/components/local-time";
import { spaceDescription } from "@/lib/content";
import { AvailabilityRefresh } from '@/components/availability-refresh';
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  if (!isLocale(locale)) notFound();
  await requireUser(locale);
  const s = (await spaces()).find((s) => s.id === Number(id));
  if (!s) notFound();
  const t = messages[locale];
  return (
    <>
      <h1>{s.name}</h1>
      <AvailabilityRefresh/>
      <div className="detail-layout">
        <section>
          <p className="lead">
            {spaceDescription(s.id, s.description, locale)}
          </p>
          <p>
            {t.capacity}: {s.capacity} {t.people}
          </p>
          <h2>{t.schedule}</h2>
          {s.reservations.length ? (
            s.reservations.map(
              (r: {
                id: number;
                name: string;
                starts_at: string;
                ends_at: string;
              }) => (
                <p key={r.id}>
                  {r.name}
                  <br />
                  <LocalTime value={r.starts_at} locale={locale} /> /{" "}
                  <LocalTime value={r.ends_at} locale={locale} />
                </p>
              ),
            )
          ) : (
            <p>{t.available}</p>
          )}
        </section>
        <OperationForm locale={locale} spaceId={s.id} />
      </div>
    </>
  );
}
