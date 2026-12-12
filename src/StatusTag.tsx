import type { ReactNode } from "react";

const TONES = {
  neutral: "bg-surface-subtle text-ink",
  success: "bg-success-bg text-on-success-bg",
  warning: "bg-warning-bg text-on-warning-bg",
  danger: "bg-danger-bg text-on-danger-bg",
  info: "bg-info-bg text-on-info-bg",
};

export type StatusTagProps = { tone?: keyof typeof TONES; children: ReactNode };

export function StatusTag({ tone = "neutral", children }: StatusTagProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${TONES[tone]}`}>
      {children}
    </span>
  );
}
