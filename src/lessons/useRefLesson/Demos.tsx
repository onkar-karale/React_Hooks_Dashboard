import { useEffect, useRef, useState } from "react";
import { Callout } from "../../components/ui/Callout";
import { DemoCard } from "../../components/ui/DemoCard";
import {
  VersionToggle,
  type DemoVersion,
} from "../../components/ui/VersionToggle";

const renderCountCode = `// Working: useRef counts without causing re-renders
const renders = useRef(0);
useEffect(() => {
  renders.current += 1;
});

// Common mistake: setState inside useEffect loops!
const [renders, setRenders] = useState(0);
useEffect(() => {
  setRenders((c) => c + 1); // infinite loop!
});`;

const threeWayCode = `const [stateCount, setStateCount] = useState(0);
const refCount = useRef(0);
const plainCount = 0;

// State: remembers AND redraws
setStateCount(stateCount + 1);

// Ref: remembers, NEVER redraws
refCount.current += 1;`;

const focusCode = `const inputRef = useRef<HTMLInputElement>(null);

<input ref={inputRef} defaultValue="Hello, ref!" />
<button onClick={() => inputRef.current?.focus()}>Focus</button>
<button onClick={() => inputRef.current?.select()}>Select</button>`;

const previousCode = `const [value, setValue] = useState("");
const [previousValue, setPreviousValue] = useState("");

const handleChange = (next: string) => {
  setPreviousValue(value);
  setValue(next);
};`;

const stopwatchCode = `const timerId = useRef<number | null>(null);

const start = () => {
  if (timerId.current !== null) return;
  timerId.current = window.setInterval(() => {
    setSeconds((s) => s + 1);
  }, 1000);
};

const stop = () => {
  if (timerId.current !== null) {
    clearInterval(timerId.current);
    timerId.current = null;
  }
};`;

const readOnSubmitCode = `const nameRef = useRef<HTMLInputElement>(null);
const [greeting, setGreeting] = useState("");

<input ref={nameRef} placeholder="Your name" />
<button onClick={() => setGreeting(nameRef.current?.value ?? "")}>
  Say hello
</button>`;

const MAX_SAFE_LOOPS = 5;

/* ============================================================
   DEMO 1: Counting renders (the job state can't do)
   ============================================================ */
export function RenderCountDemo() {
  const [version, setVersion] = useState<DemoVersion>("working");
  const [text, setText] = useState("");
  const [updatesObserved, setUpdatesObserved] = useState(0);
  const [loopCount, setLoopCount] = useState(0);

  // Safely demonstrate the infinite-loop mistake with a hard cap
  useEffect(() => {
    if (version !== "mistake" || loopCount >= MAX_SAFE_LOOPS) return;
    const id = window.setTimeout(() => {
      setLoopCount((c) => c + 1);
    }, 180);
    return () => window.clearTimeout(id);
  }, [version, loopCount]);

  const choose = (next: DemoVersion) => {
    setVersion(next);
    if (next === "mistake") setLoopCount(0);
  };

  return (
    <DemoCard
      code={renderCountCode}
      liveLabel={
        version === "mistake"
          ? `loop guard: ${loopCount}/${MAX_SAFE_LOOPS}`
          : `updates = ${updatesObserved}`
      }
      highlightLine={version === "mistake" ? 10 : 4}
    >
      <VersionToggle value={version} onChange={choose} />
      {version === "working" ? (
        <>
          <p>Type in the box and watch the counter:</p>
          <input
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setUpdatesObserved((count) => count + 1);
            }}
            placeholder="Type anything..."
            aria-label="Type to cause renders"
          />
          <p className="readout">
            Updates observed: <strong>{updatesObserved}</strong>
          </p>
          <p className="small">
            The counter tracks input changes directly in the event handler. It
            starts at 0 and does not count the initial render.
          </p>
        </>
      ) : (
        <div className="rounded-[10px] border border-border-subtle bg-code-bg/35 p-3">
          <p className="readout">
            Simulated state renders: <strong>{loopCount}</strong> /{" "}
            {MAX_SAFE_LOOPS}
          </p>
          <button onClick={() => setLoopCount(0)}>Replay capped loop</button>
          <Callout tone="danger">
            {loopCount >= MAX_SAFE_LOOPS
              ? `Safety guard stopped at ${MAX_SAFE_LOOPS} renders. Storing a render counter in useState and updating it inside useEffect causes an infinite loop — use useRef instead.`
              : "Updating state inside useEffect triggers another render, which updates state again..."}
          </Callout>
        </div>
      )}
    </DemoCard>
  );
}

/* ============================================================
   DEMO 2: State vs ref vs plain variable
   ============================================================ */
export function ThreeWayDemo() {
  const [stateCount, setStateCount] = useState(0);
  const refCount = useRef(0);
  const [displayedRefCount, setDisplayedRefCount] = useState(0);
  const [, setRenderTick] = useState(0);
  const plainCount = 0; // a normal variable: reborn as 0 on every render

  return (
    <DemoCard
      code={threeWayCode}
      liveLabel={`state = ${stateCount} · shown ref = ${displayedRefCount}`}
    >
      <div className="my-2.5 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="min-w-0 rounded-[10px] border border-border-subtle bg-surface p-3">
          <h4 className="m-0 mb-0.5 text-accent">useState</h4>
          <p className="small m-0 mb-2">Remembers and redraws</p>
          <div className="mt-1.5 mb-2.5 font-mono text-[2rem] font-bold text-success">
            {stateCount}
          </div>
          <button onClick={() => setStateCount(stateCount + 1)}>+1</button>
        </div>

        <div className="min-w-0 rounded-[10px] border border-border-subtle bg-surface p-3">
          <h4 className="m-0 mb-0.5 text-accent">useRef</h4>
          <p className="small m-0 mb-2">Remembers, never redraws</p>
          <div className="mt-1.5 mb-2.5 font-mono text-[2rem] font-bold text-warning">
            {displayedRefCount}
          </div>
          <button
            onClick={() => {
              refCount.current += 1;
            }}
          >
            +1
          </button>
        </div>

        <div className="min-w-0 rounded-[10px] border border-border-subtle bg-surface p-3">
          <h4 className="m-0 mb-0.5 text-accent">plain variable</h4>
          <p className="small m-0 mb-2">Forgets on every render</p>
          <div className="mt-1.5 mb-2.5 font-mono text-[2rem] font-bold text-danger">
            {plainCount}
          </div>
          <button
            onClick={() => {
              setRenderTick((tick) => tick + 1);
            }}
          >
            +1 (redraw)
          </button>
        </div>
      </div>

      <button onClick={() => setDisplayedRefCount(refCount.current)}>
        Force a redraw
      </button>

      <div className="note">
        <strong>Try this:</strong> click the ref's +1 a few times. The Render
        badge stays still! Now click <em>Force a redraw</em>. The ref jumps to
        the right number because it kept the count all along. The plain variable
        resets to 0, and state updates instantly.
      </div>
    </DemoCard>
  );
}

/* ============================================================
   DEMO 3: Reaching into the DOM
   ============================================================ */
export function FocusDemo() {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <DemoCard code={focusCode} liveLabel="DOM ref">
      <input
        ref={inputRef}
        defaultValue="Hello, ref!"
        aria-label="Field controlled by the buttons"
      />
      <p>
        <button onClick={() => inputRef.current?.focus()}>Focus</button>
        <button onClick={() => inputRef.current?.select()}>Select text</button>
        <button
          onClick={() => {
            if (inputRef.current) {
              inputRef.current.value = "";
              inputRef.current.focus();
            }
          }}
        >
          Clear and focus
        </button>
      </p>
    </DemoCard>
  );
}

/* ============================================================
   DEMO 4: Remembering the previous value
   ============================================================ */
export function PreviousDemo() {
  const [value, setValue] = useState("");
  const [previousValue, setPreviousValue] = useState("");

  return (
    <DemoCard code={previousCode} liveLabel={`prev = "${previousValue || ""}"`}>
      <input
        value={value}
        onChange={(e) => {
          setPreviousValue(value);
          setValue(e.target.value);
        }}
        placeholder="Type, then keep typing"
        aria-label="Value to track"
      />
      <p className="readout">
        Current value: <strong>{value || "(empty)"}</strong>
      </p>
      <p className="readout">
        Previous value: <strong>{previousValue || "(empty)"}</strong>
      </p>
    </DemoCard>
  );
}

/* ============================================================
   DEMO 5: A stopwatch that keeps its timer id in a ref
   ============================================================ */
const format = (total: number) => {
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
};

export function StopwatchDemo() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const timerId = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = () => {
    if (timerId.current !== null) return; // already running
    setRunning(true);
    timerId.current = setInterval(() => setSeconds((s) => s + 1), 1000);
  };

  const stop = () => {
    if (timerId.current !== null) {
      clearInterval(timerId.current);
      timerId.current = null;
    }
    setRunning(false);
  };

  const reset = () => {
    stop();
    setSeconds(0);
  };

  // Clean up if the lesson is closed while the timer is running.
  useEffect(() => {
    return () => {
      if (timerId.current !== null) clearInterval(timerId.current);
    };
  }, []);

  return (
    <DemoCard code={stopwatchCode} liveLabel={format(seconds)}>
      <span className="mr-3 mb-1.5 inline-block min-w-[140px] rounded-[10px] border border-border-subtle bg-code-bg px-4 py-2 text-center font-mono text-[2rem] text-success">
        {format(seconds)}
      </span>
      <button onClick={start} disabled={running}>
        Start
      </button>
      <button onClick={stop} disabled={!running}>
        Stop
      </button>
      <button onClick={reset}>Reset</button>
      <p className="small">
        The seconds are state (the screen must show them). The timer id is a ref
        (the screen never shows it, but we must remember it to stop the clock).
      </p>
    </DemoCard>
  );
}

/* ============================================================
   DEMO 6: Reading an input only when needed
   ============================================================ */
export function ReadOnSubmitDemo() {
  const nameRef = useRef<HTMLInputElement>(null);
  const [greeting, setGreeting] = useState("");

  return (
    <DemoCard
      code={readOnSubmitCode}
      liveLabel={greeting ? `"${greeting}"` : "uncontrolled"}
    >
      <input ref={nameRef} placeholder="Your name" aria-label="Your name" />
      <button onClick={() => setGreeting(nameRef.current?.value ?? "")}>
        Say hello
      </button>
      <p className="readout">
        {greeting ? `Hello, ${greeting}!` : "Type a name and press the button."}
      </p>
      <p className="small">
        Typing in this box causes zero re-renders. The value is read from the
        DOM only when you click.
      </p>
    </DemoCard>
  );
}
