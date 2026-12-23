import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Callout } from "../../components/ui/Callout";
import { DemoCard } from "../../components/ui/DemoCard";
import { RenderScope } from "../../components/ui/RenderBadge";
import {
  VersionToggle,
  type DemoVersion,
} from "../../components/ui/VersionToggle";

const memoCode = `// Common mistake: runs on EVERY render
const result = expensiveCalculation(count);

// Working version: cached until count changes
const result = useMemo(() => {
  return expensiveCalculation(count);
}, [count]);`;

// A deliberately slow function that simulates heavy processing
const expensiveCalculation = (num: number) => {
  let result = num;
  for (let i = 0; i < 15000000; i++) {
    result += 1;
  }
  return result;
};

export function MemoDemo() {
  const [version, setVersion] = useState<DemoVersion>("working");

  return (
    <DemoCard
      code={memoCode}
      liveLabel={version === "working" ? "useMemo ON" : "useMemo OFF"}
      highlightLine={version === "mistake" ? 2 : 5}
      trackRender={false}
      className="!p-5 !pt-[42px]"
    >
      <VersionToggle value={version} onChange={setVersion} />
      {version === "working" ? (
        <GoodPerformanceDemo />
      ) : (
        <BadPerformanceDemo />
      )}
    </DemoCard>
  );
}

function BadPerformanceDemo() {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState<string[]>([]);
  const calcRuns = useRef(0);
  const calcRunsRef = useRef<HTMLElement>(null);

  // BAD: Runs on every single render, even when just adding a todo
  const calculation = expensiveCalculation(count);

  useLayoutEffect(() => {
    calcRuns.current += 1;
    if (calcRunsRef.current) {
      calcRunsRef.current.textContent = `${calcRuns.current}x`;
    }
  });

  return (
    <RenderScope className="flex flex-col gap-4 rounded-lg border border-border-subtle border-l-4 border-l-danger bg-surface p-5 pt-10">
      <h4 className="m-0 text-[1.1rem] text-heading">Without useMemo</h4>
      <p className="small">
        Adding a Todo re-runs the heavy math every single time.
      </p>

      <div className="flex flex-wrap gap-3">
        <button
          className="!m-0 flex-1 !px-4 !py-2.5 text-center font-semibold"
          onClick={() => setTodos([...todos, "New Todo"])}
        >
          Add Todo ({todos.length})
        </button>
        <button
          className="!m-0 flex-1 !border-danger-soft !px-4 !py-2.5 text-center font-semibold !text-danger"
          onClick={() => setCount((c) => c + 1)}
        >
          Update Count ({count})
        </button>
      </div>

      <div className="rounded-md border border-border-subtle bg-surface-2 p-3 text-center text-[1.1rem] text-text">
        Result: <strong className="font-mono text-[1.2rem] text-accent">{calculation}</strong> · Math ran:{" "}
        <strong ref={calcRunsRef} className="font-mono text-[1.2rem] text-accent">1x</strong>
      </div>
      <Callout tone="warning">
        Notice the math counter increases even when you only click{" "}
        <strong>Add Todo</strong>.
      </Callout>
    </RenderScope>
  );
}

function GoodPerformanceDemo() {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState<string[]>([]);
  const calcRuns = useRef(0);
  const calcRunsRef = useRef<HTMLElement>(null);

  // GOOD: Only runs when 'count' changes. Adding a todo is instant.
  const calculation = useMemo(() => expensiveCalculation(count), [count]);

  useLayoutEffect(() => {
    calcRuns.current += 1;
    if (calcRunsRef.current) {
      calcRunsRef.current.textContent = `${calcRuns.current}x`;
    }
  }, [count]);

  return (
    <RenderScope className="flex flex-col gap-4 rounded-lg border border-border-subtle border-l-4 border-l-success bg-surface p-5 pt-10">
      <h4 className="m-0 text-[1.1rem] text-heading">With useMemo</h4>
      <p className="small">
        Adding a Todo is instant. The heavy math is cached and skipped.
      </p>

      <div className="flex flex-wrap gap-3">
        <button
          className="!m-0 flex-1 !px-4 !py-2.5 text-center font-semibold"
          onClick={() => setTodos([...todos, "New Todo"])}
        >
          Add Todo ({todos.length})
        </button>
        <button
          className="!m-0 flex-1 !border-success-soft !px-4 !py-2.5 text-center font-semibold !text-success"
          onClick={() => setCount((c) => c + 1)}
        >
          Update Count ({count})
        </button>
      </div>

      <div className="rounded-md border border-border-subtle bg-surface-2 p-3 text-center text-[1.1rem] text-text">
        Result: <strong className="font-mono text-[1.2rem] text-accent">{calculation}</strong> · Math ran:{" "}
        <strong ref={calcRunsRef} className="font-mono text-[1.2rem] text-accent">1x</strong>
      </div>
      <Callout tone="info">
        Click <strong>Add Todo</strong>: the component re-renders, but the math
        counter stays frozen until <code>count</code> changes.
      </Callout>
    </RenderScope>
  );
}
