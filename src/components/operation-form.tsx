"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
export function OperationForm({
  locale,
  bookId,
  spaceId,
  stock = 20,
}: {
  locale: Locale;
  bookId?: number;
  spaceId?: number;
  stock?: number;
}) {
  const t = messages[locale],
    router = useRouter();
  const [busy, setBusy] = useState(false),
    [status, setStatus] = useState("");
  return (
    <form
      className="operation"
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        setBusy(true);
        setStatus("");
        const f = new FormData(e.currentTarget);
        try {
          const payload = bookId
            ? { bookId, quantity: Number(f.get("quantity")) }
            : {
                spaceId,
                startsAt: new Date(String(f.get("start"))).toISOString(),
                endsAt: new Date(String(f.get("end"))).toISOString(),
              };
          const res = await fetch(
            bookId ? "/api/orders" : "/api/reservations",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            },
          );
          const result = await res.json();
          setStatus(
            res.ok
              ? t.success
              : result.error === "conflict"
                ? t.conflict
                : result.error === "invalid"
                  ? t.invalid
                  : t.error,
          );
          if (res.ok) router.refresh();
        } catch {
          setStatus(t.error);
        } finally {
          setBusy(false);
        }
      }}
    >
      {bookId ? (
        <label>
          {t.quantity}
          <input
            name="quantity"
            type="number"
            min="1"
            max={Math.min(stock, 20)}
            defaultValue="1"
            required
          />
        </label>
      ) : (
        <>
          <p className="muted">{t.timezone}</p>
          <label>
            {t.start}
            <input name="start" type="datetime-local" required />
          </label>
          <label>
            {t.end}
            <input name="end" type="datetime-local" required />
          </label>
        </>
      )}
      <button disabled={busy || (!!bookId && stock < 1)} aria-busy={busy}>
        {busy ? t.loading : bookId ? t.buy : t.booking}
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
