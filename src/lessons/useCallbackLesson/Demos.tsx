import React, { useCallback, useState } from "react";
import { Callout } from "../../components/ui/Callout";
import { DemoCard } from "../../components/ui/DemoCard";
import { RenderBadge } from "../../components/ui/RenderBadge";
import {
  useRenderCount,
  useRenderFlash,
} from "../../components/ui/useRenderCount";
import {
  VersionToggle,
  type DemoVersion,
} from "../../components/ui/VersionToggle";

const callbackCode = `// Common mistake: new function every render
const handleClick = () => setCountB(countB + 1);

// Working version: same function until countB changes
const handleClick = useCallback(() => {
  setCountB((prev) => prev + 1);
}, [countB]);

const ChildButton = React.memo(({ onClick, text }) => (
  <button onClick={onClick}>{text}</button>
));`;

// The Child Component: Wrapped in React.memo so it only re-renders if props change.
const ChildButton = React.memo(
  ({
    onClick,
    text,
    type,
  }: {
    onClick: () => void;
    text: string;
    type: "bad" | "good";
  }) => {
    const renders = useRenderCount();
    const ref = useRenderFlash<HTMLButtonElement>(renders);

    return (
      <button
        ref={ref}
        className={`relative !m-0 flex flex-col items-center gap-1.5 overflow-hidden !px-6 !py-3 font-semibold ${
          type === "bad"
            ? "active:!border-danger active:!bg-danger-soft"
            : "active:!border-success active:!bg-success-soft"
        }`}
        onClick={onClick}
      >
        {text}
        <RenderBadge count={renders} floating={false} />
      </button>
    );
  },
);

export function CallbackDemo() {
  const [version, setVersion] = useState<DemoVersion>("working");
  const [countA, setCountA] = useState(0);
  const [countB, setCountB] = useState(0);

  // BAD: Recreated every time this parent renders
  const handleUnmemoizedA = () => setCountA((prev) => prev + 1);
  const handleUnmemoizedB = () => setCountB((prev) => prev + 1);

  // GOOD: Memoized. Only recreated if countB changes
  const handleMemoizedB = useCallback(() => {
    setCountB(countB + 1);
  }, [countB]);

  return (
    <DemoCard
      code={callbackCode}
      liveLabel={`A = ${countA} · B = ${countB}`}
      highlightLine={version === "mistake" ? 2 : 5}
      trackRender={false}
      className="!p-5 !pt-[42px]"
    >
      <VersionToggle value={version} onChange={setVersion} />
      <div className="compare">
        <div className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-surface p-5">
          <h4 className="m-0 text-[1.1rem] text-heading">Unmemoized button</h4>
          <p className="small">
            Handler is recreated every render, so this button always flashes.
          </p>
          <div className="rounded-md border border-border-subtle bg-surface-2 p-3 text-center text-[1.2rem] text-text">
            Count A: <strong className="text-accent">{countA}</strong>
          </div>
          <ChildButton
            type="bad"
            onClick={handleUnmemoizedA}
            text="Update A"
          />
        </div>

        <div className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-surface p-5">
          <h4 className="m-0 text-[1.1rem] text-heading">
            {version === "working"
              ? "With useCallback"
              : "Without useCallback"}
          </h4>
          <p className="small">
            {version === "working"
              ? "Click Update A: this button stays still with the same render count."
              : "Click Update A: this button ALSO re-renders because its prop changed."}
          </p>
          <div className="rounded-md border border-border-subtle bg-surface-2 p-3 text-center text-[1.2rem] text-text">
            Count B: <strong className="text-accent">{countB}</strong>
          </div>
          <ChildButton
            type={version === "working" ? "good" : "bad"}
            onClick={version === "working" ? handleMemoizedB : handleUnmemoizedB}
            text="Update B"
          />
        </div>
      </div>
      <Callout tone={version === "mistake" ? "warning" : "info"}>
        {version === "mistake"
          ? "Both buttons receive brand-new function references on every parent render, defeating React.memo."
          : "useCallback keeps Button B's onClick reference identical until countB changes, so React.memo skips re-rendering it."}
      </Callout>
    </DemoCard>
  );
}
