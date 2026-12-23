import { memo, type ReactNode } from "react";
import { useRenderCount, useRenderFlash } from "./useRenderCount";

export function RenderBadge({
  count,
  floating = true,
}: {
  count: number;
  floating?: boolean;
}) {
  return (
    <span
      className={
        floating
          ? "absolute top-2.5 right-2.5 z-10 rounded-full border border-accent/35 bg-code-bg/80 px-2.25 py-[3px] text-[0.72rem] font-bold tracking-[0.02em] text-accent"
          : "static rounded-full border border-accent/35 bg-code-bg/80 px-2.25 py-[3px] text-[0.72rem] font-semibold tracking-[0.02em] text-accent"
      }
    >
      Renders: {count}
    </span>
  );
}

type RenderScopeProps = {
  children: ReactNode;
  className?: string;
  badge?: "corner" | "inline";
};

export const RenderScope = memo(function RenderScope({
  children,
  className,
  badge = "corner",
}: RenderScopeProps) {
  const renders = useRenderCount();
  const ref = useRenderFlash<HTMLDivElement>(renders);

  return (
    <div
      ref={ref}
      className={["relative", className].filter(Boolean).join(" ")}
    >
      <RenderBadge count={renders} floating={badge === "corner"} />
      {children}
    </div>
  );
});
