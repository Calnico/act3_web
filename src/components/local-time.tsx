"use client";
import { useEffect, useState } from "react";
export function LocalTime({
  value,
  locale,
}: {
  value: string;
  locale: string;
}) {
  const [text, setText] = useState(value);
  useEffect(() => {
    setText(
      new Intl.DateTimeFormat(locale, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(value)),
    );
  }, [value, locale]);
  return <time dateTime={value}>{text}</time>;
}
