"use client";
import { useParams } from "next/navigation";
import { isLocale } from "@/lib/locales";
import { messages } from "@/lib/messages";
export default function ErrorPage({ reset }: { reset: () => void }) {
  const p = useParams();
  const t =
    messages[
      typeof p.locale === "string" && isLocale(p.locale) ? p.locale : "es"
    ];
  return (
    <section>
      <h1>{t.unavailable}</h1>
      <p>{t.error}</p>
      <button onClick={reset}>{t.retry}</button>
    </section>
  );
}
