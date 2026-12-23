import { useState, type ReactNode } from "react";
import { CodeBlock } from "./CodeBlock";
import { RenderScope } from "./RenderBadge";

type DemoCardProps = {
  children: ReactNode;
  code: string;
  liveLabel?: string;
  highlightLine?: number;
  /** When false, child scopes own the flash (useCallback / useMemo). */
  trackRender?: boolean;
  className?: string;
};

export function DemoCard({
  children,
  code,
  liveLabel,
  highlightLine,
  trackRender = true,
  className,
}: DemoCardProps) {
  const [open, setOpen] = useState(false);
  const surfaceClass = [
    "demo relative min-w-0 rounded-xl border border-white/8 bg-surface/55 px-4 pt-[42px] pb-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-[14px]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="mt-3">
      <div className="mb-2 flex items-center justify-between gap-2.5">
        {liveLabel ? (
          <span className="rounded-full bg-inline-code-bg px-2.5 py-1 font-mono text-[0.78rem] text-inline-code-text">
            {liveLabel}
          </span>
        ) : (
          <span />
        )}
        <button
          type="button"
          className="!m-0"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Hide code" : "View code"}
        </button>
      </div>
      <div
        className={`min-w-0 ${
          open
            ? "flex flex-col gap-3 lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start"
            : ""
        }`}
      >
        {trackRender ? (
          <RenderScope className={surfaceClass}>{children}</RenderScope>
        ) : (
          <div className={surfaceClass}>{children}</div>
        )}
        {open ? <CodeBlock code={code} highlightLine={highlightLine} /> : null}
      </div>
    </div>
  );
}
