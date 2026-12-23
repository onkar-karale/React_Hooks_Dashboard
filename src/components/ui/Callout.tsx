import type { ReactNode } from "react";

const TONE_CLASSES = {
  info: "border-border-subtle bg-primary/12",
  warning: "border-warning-border bg-warning-soft",
  danger: "border-red-500/35 bg-danger-soft",
} as const;

export function Callout({
  tone = "info",
  children,
}: {
  tone?: "info" | "warning" | "danger";
  children: ReactNode;
}) {
  return (
    <div
      className={`mt-3 rounded-[10px] border px-3.5 py-3 text-[0.92rem] ${TONE_CLASSES[tone]}`}
    >
      {children}
    </div>
  );
}
