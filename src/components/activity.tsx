"use client";
import { useCallback, useEffect, useState } from "react";
import { Locale, currency } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { LocalTime } from "./local-time";
type Order = {
  id: number;
  title: string;
  created_at: string;
  quantity: number;
  unit_price: string;
};
type Reservation = {
  id: number;
  name: string;
  starts_at: string;
  ends_at: string;
  cancelled_at: string | null;
};
export function Activity({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const [orders, setOrders] = useState<Order[]>([]),
    [reservations, setReservations] = useState<Reservation[]>([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [busy, setBusy] = useState<number | null>(null);
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [o, r] = await Promise.all([
        fetch("/api/orders"),
        fetch("/api/reservations"),
      ]);
      if (!o.ok || !r.ok) throw Error();
      setOrders((await o.json()).data);
      setReservations((await r.json()).data);
    } catch {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  }, [t.error]);
  useEffect(() => {
    void load();
  }, [load]);
  if (loading) return <p aria-busy="true">{t.loading}</p>;
  if (error)
    return (
      <>
        <p role="alert">{error}</p>
        <button onClick={() => void load()}>{t.retry}</button>
      </>
    );
  return (
    <>
      <h2>{t.purchases}</h2>
      {!orders.length ? (
        <p>{t.noPurchases}</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t.book}</th>
                <th>{t.quantity}</th>
                <th>{t.total}</th>
                <th>{t.start}</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={`${o.id}-${o.title}`}>
                  <td>{o.title}</td>
                  <td>{o.quantity}</td>
                  <td>{currency(o.quantity * Number(o.unit_price), locale)}</td>
                  <td>
                    <LocalTime value={o.created_at} locale={locale} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <h2>{t.bookings}</h2>
      {!reservations.length ? (
        <p>{t.noBookings}</p>
      ) : (
        reservations.map((r) => (
          <article className="reservation" key={r.id}>
            <h3>{r.name}</h3>
            <p>
              <LocalTime value={r.starts_at} locale={locale} /> /{" "}
              <LocalTime value={r.ends_at} locale={locale} />
            </p>
            {!r.cancelled_at && Date.parse(r.starts_at) > Date.now() && (
              <button
                disabled={busy !== null}
                onClick={async () => {
                  if (!window.confirm(t.confirm)) return;
                  setBusy(r.id);
                  try {
                    const res = await fetch(`/api/reservations/${r.id}`, {
                      method: "DELETE",
                    });
                    if (!res.ok) throw Error();
                    await load();
                  } catch {
                    setError(t.error);
                  } finally {
                    setBusy(null);
                  }
                }}
              >
                {busy === r.id ? t.loading : t.cancel}
              </button>
            )}
            {r.cancelled_at && <s>{t.cancel}</s>}
          </article>
        ))
      )}
    </>
  );
}
