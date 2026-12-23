import { memo, type ReactNode, type RefObject } from "react";
import { useRenderTracker } from "./useRenderCount";

export function RenderBadge({
  badgeRef,
  floating = true,
}: {
  badgeRef?: RefObject<HTMLSpanElement | null>;
  floating?: boolean;
}) {
  return (
    <span
      ref={badgeRef}
      className={
        floating
          ? "absolute top-2.5 right-2.5 z-10 rounded-full border border-accent/35 bg-code-bg/80 px-2.25 py-[3px] text-[0.72rem] font-bold tracking-[0.02em] text-accent"
          : "static rounded-full border border-accent/35 bg-code-bg/80 px-2.25 py-[3px] text-[0.72rem] font-semibold tracking-[0.02em] text-accent"
      }
    >
      Renders: 1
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
  const { targetRef, badgeRef } = useRenderTracker<HTMLDivElement>();

  return (
    <div
      ref={targetRef}
      className={["relative", className].filter(Boolean).join(" ")}
    >
      <RenderBadge badgeRef={badgeRef} floating={badge === "corner"} />
      {children}
    </div>
  );
});
