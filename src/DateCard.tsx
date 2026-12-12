import type { ComponentProps } from "react";
import { Card } from "./Card";

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export type DateCardProps = ComponentProps<"div"> & {
  /** `AAAA-MM-DD`. Lida como texto, sem conversão de fuso. */
  date: string;
};

export function DateCard({ date, children, className = "", ...props }: DateCardProps) {
  const match = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.exec(date);

  return (
    <Card {...props} className={`flex items-center gap-4 ${className}`}>
      {match && (
        <time
          dateTime={date}
          className="flex min-w-14 flex-col items-center rounded-card bg-gold-soft px-2 py-2 text-on-gold-soft"
        >
          <span className="font-heading text-2xl leading-none">{Number(match[2])}</span>
          <span className="text-xs font-semibold uppercase">{MONTHS[Number(match[1]) - 1]}</span>
        </time>
      )}
      <div className="min-w-0 flex-1">{children}</div>
    </Card>
  );
}
