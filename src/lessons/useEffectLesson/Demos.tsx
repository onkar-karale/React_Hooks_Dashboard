import { useCallback, useEffect, useRef, useState } from "react";
import { Callout } from "../../components/ui/Callout";
import { DemoCard } from "../../components/ui/DemoCard";
import {
  VersionToggle,
  type DemoVersion,
} from "../../components/ui/VersionToggle";

/* ============================================================
   All interactive Demos for the useEffect lesson.
   ============================================================ */

/* ---------- 1. Change the browser tab title (Understand, section 1) ---------- */
const titleCode = `const [count, setCount] = useState(0);

useEffect(() => {
  const original = document.title;
  document.title = \`Clicks: \${count}\`;
  return () => {
    document.title = original;
  };
}, [count]);`;

export const TitleDemo = () => {
  const [count, setCount] = useState(0);
  const [line, setLine] = useState<number | undefined>();

  useEffect(() => {
    const original = document.title;
    document.title = `Clicks: ${count}`;
    return () => {
      document.title = original;
    };
  }, [count]);

  return (
    <DemoCard
      code={titleCode}
      liveLabel={`count = ${count}`}
      highlightLine={line ?? 3}
    >
      <p className="color-line">
        Count: <strong>{count}</strong>
      </p>
      <button
        onClick={() => {
          setCount((prev) => prev + 1);
          setLine(5);
        }}
      >
        Click me
      </button>
      <button
        onClick={() => {
          setCount(0);
          setLine(3);
        }}
      >
        Reset
      </button>
      <p className="small">
        Look at the title of this browser tab while you click.
      </p>
    </DemoCard>
  );
};

/* ---------- 2. Mount, update, unmount (Understand, section 4) ---------- */
type ChildProps = { onLog: (message: string) => void };

const LifecycleChild = ({ onLog }: ChildProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    onLog(`EFFECT: runs after the screen shows count = ${count}`);
    // The returned function is the CLEANUP. It runs before the next effect and on removal.
    return () =>
      onLog(`CLEANUP: undoing the effect that used count = ${count}`);
  }, [count, onLog]);

  return (
    <p>
      Child component: count = <strong>{count}</strong>{" "}
      <button onClick={() => setCount((prev) => prev + 1)}>+1</button>
    </p>
  );
};

const lifecycleCode = `useEffect(() => {
  onLog("EFFECT runs after paint");
  return () => onLog("CLEANUP before the next effect");
}, [count, onLog]);`;

export const LifecycleDemo = () => {
  const [show, setShow] = useState(true);
  const [log, setLog] = useState<string[]>([]);
  const [hookLine, setHookLine] = useState<number | undefined>();

  // useCallback keeps the SAME function between renders (you will learn it soon).
  // Without it, onLog would change every render and the child effect would re-run constantly.
  const addLog = useCallback((message: string) => {
    setLog((prev) => [message, ...prev].slice(0, 8)); // newest first, keep 8 lines
  }, []);

  return (
    <DemoCard
      code={lifecycleCode}
      liveLabel={show ? "child mounted" : "child removed"}
      highlightLine={hookLine ?? 1}
    >
      <button
        onClick={() => {
          setShow((prev) => !prev);
          setHookLine(1);
        }}
      >
        {show ? "Remove the child" : "Show the child"}
      </button>
      <button onClick={() => setLog([])}>Clear log</button>

      {show && <LifecycleChild onLog={addLog} />}

      <p className="small">Log (newest first):</p>
      <ul className="log">
        {log.length === 0 && <li>Nothing yet.</li>}
        {log.map((entry, i) => (
          <li key={`${log.length - i}-${entry}`}>{entry}</li>
        ))}
      </ul>
    </DemoCard>
  );
};

/* ---------- 3. The three dependency modes (Practice, section 5) ---------- */
const dependencyCode = `// Working: use refs or narrow dependencies
useEffect(() => {
  runs.current.every += 1;
}); // no array: after every render

useEffect(() => {
  runs.current.once += 1;
}, []); // only after the first render

useEffect(() => {
  runs.current.onCount += 1;
}, [count]); // when count changes

// Common mistake: setState in an effect with no deps
useEffect(() => {
  setCount((c) => c + 1); // infinite loop!
});`;

const MAX_SAFE_LOOPS = 5;

export const DependencyDemo = () => {
  const [version, setVersion] = useState<DemoVersion>("working");
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);
  const [report, setReport] = useState("Click around, then press Show.");
  const [hookLine, setHookLine] = useState<number | undefined>();
  const [loopCount, setLoopCount] = useState(0);

  // useRef = a box that survives redraws WITHOUT causing one (you will learn it soon).
  // We use it as three counters, because setting state inside these effects would loop.
  const runs = useRef({ every: 0, once: 0, onCount: 0 });

  useEffect(() => {
    runs.current.every += 1;
  }); // no array: after EVERY render
  useEffect(() => {
    runs.current.once += 1;
  }, []); // []: only after the first render
  useEffect(() => {
    runs.current.onCount += 1;
  }, [count]); // [count]: first render + when count changes

  // Safely demonstrate the infinite-loop mistake by capping at MAX_SAFE_LOOPS
  useEffect(() => {
    if (version !== "mistake" || loopCount >= MAX_SAFE_LOOPS) return;
    const id = window.setTimeout(() => {
      setLoopCount((c) => c + 1);
    }, 180);
    return () => window.clearTimeout(id);
  }, [version, loopCount]);

  // Reading the box inside a click handler is fine
  const show = () => {
    const r = runs.current;
    setReport(
      `no array: ${r.every}  |  []: ${r.once}  |  [count]: ${r.onCount}`,
    );
  };

  const choose = (next: DemoVersion) => {
    setVersion(next);
    if (next === "mistake") {
      setLoopCount(0);
      setHookLine(15);
    } else {
      setHookLine(10);
    }
  };

  return (
    <DemoCard
      code={dependencyCode}
      liveLabel={
        version === "mistake"
          ? `loop guard: ${loopCount}/${MAX_SAFE_LOOPS}`
          : `count = ${count} · other = ${other}`
      }
      highlightLine={hookLine}
    >
      <VersionToggle value={version} onChange={choose} />
      {version === "working" ? (
        <>
          <button
            onClick={() => {
              setCount((prev) => prev + 1);
              setHookLine(10);
            }}
          >
            count + 1 ({count})
          </button>
          <button
            onClick={() => {
              setOther((prev) => prev + 1);
              setHookLine(2);
            }}
          >
            other + 1 ({other})
          </button>
          <button onClick={show}>Show how often each effect ran</button>
          <p className="small">{report}</p>
        </>
      ) : (
        <div className="rounded-[10px] border border-border-subtle bg-code-bg/35 p-3">
          <p className="color-line">
            Auto-triggered renders: <strong>{loopCount}</strong> /{" "}
            {MAX_SAFE_LOOPS}
          </p>
          <button onClick={() => setLoopCount(0)}>Replay capped loop</button>
          <Callout tone="danger">
            {loopCount >= MAX_SAFE_LOOPS
              ? `Safety guard stopped this loop at ${MAX_SAFE_LOOPS} renders so your browser won't freeze. Calling setState unconditionally inside useEffect without a dependency array re-triggers itself forever.`
              : "Setting state inside useEffect with no dependency array re-runs the effect after every render..."}
          </Callout>
        </div>
      )}
    </DemoCard>
  );
};

/* ---------- 4. Cleanup: a stopwatch (Practice, section 6) ---------- */
const timerCode = `// Working: return a cleanup function
useEffect(() => {
  if (!running) return;
  const id = setInterval(() => {
    setSeconds((prev) => prev + 1);
  }, 1000);
  return () => clearInterval(id);
}, [running]);

// Mistake: skipping clearInterval leaks extra timers
useEffect(() => {
  if (!running) return;
  setInterval(() => setSeconds((prev) => prev + 1), 1000);
}, [running]);`;

export const TimerDemo = () => {
  const [version, setVersion] = useState<DemoVersion>("working");
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [leakedCount, setLeakedCount] = useState(0);
  const [hookLine, setHookLine] = useState<number | undefined>();
  const leakedTimers = useRef<number[]>([]);

  const clearLeaked = useCallback(() => {
    leakedTimers.current.forEach((id) => window.clearInterval(id));
    leakedTimers.current = [];
    setLeakedCount(0);
  }, []);

  useEffect(() => {
    if (!running) return; // stopped: nothing to set up
    if (version === "working") {
      const id = window.setInterval(() => setSeconds((prev) => prev + 1), 1000);
      return () => window.clearInterval(id); // CLEANUP: stop THIS timer
    }
    // Common mistake: intentionally skip cleanup while in mistake mode,
    // capped at 4 timers and tracked so Reset/toggle/unmount cleans them safely.
    if (leakedTimers.current.length < 4) {
      const id = window.setInterval(() => setSeconds((prev) => prev + 1), 1000);
      leakedTimers.current.push(id);
      setLeakedCount(leakedTimers.current.length);
    }
  }, [running, version]);

  useEffect(() => () => clearLeaked(), [clearLeaked]);

  const choose = (next: DemoVersion) => {
    clearLeaked();
    setRunning(false);
    setSeconds(0);
    setVersion(next);
    setHookLine(next === "mistake" ? 11 : 7);
  };

  return (
    <DemoCard
      code={timerCode}
      liveLabel={`seconds = ${seconds}${running ? " (running)" : ""}`}
      highlightLine={hookLine ?? (version === "mistake" ? 11 : 7)}
    >
      <VersionToggle value={version} onChange={choose} />
      <p className="color-line">
        Seconds: <strong>{seconds}</strong>
      </p>
      <button
        onClick={() => {
          setRunning(true);
          setHookLine(version === "mistake" ? 13 : 4);
        }}
        disabled={running}
      >
        Start
      </button>
      <button
        onClick={() => {
          setRunning(false);
          setHookLine(version === "mistake" ? 11 : 7);
        }}
        disabled={!running}
      >
        Stop
      </button>
      <button
        onClick={() => {
          clearLeaked();
          setRunning(false);
          setSeconds(0);
          setHookLine(2);
        }}
      >
        Reset
      </button>
      {version === "mistake" ? (
        <Callout tone="warning">
          Active leaked intervals: <strong>{leakedCount}</strong> (capped at 4).
          Click Start and Stop a few times — without{" "}
          <code>clearInterval</code>, old timers keep ticking on top of each
          other!
        </Callout>
      ) : null}
    </DemoCard>
  );
};

/* ---------- 5. Cleanup: an event listener (Practice, section 7) ---------- */
const resizeCode = `const [width, setWidth] = useState(() => window.innerWidth);

useEffect(() => {
  const onResize = () => setWidth(window.innerWidth);
  window.addEventListener("resize", onResize);
  return () => window.removeEventListener("resize", onResize);
}, []);`;

export const ResizeDemo = () => {
  // Function form: runs only once, to compute the starting value
  const [width, setWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize); // SUBSCRIBE to the browser
    return () => window.removeEventListener("resize", onResize); // UNSUBSCRIBE in the cleanup
  }, []); // [] = subscribe once

  return (
    <DemoCard code={resizeCode} liveLabel={`width = ${width}px`}>
      <p className="color-line">
        Window width: <strong>{width}px</strong> (
        {width >= 700 ? "wide" : "narrow"})
      </p>
      <p className="small">
        Drag the edge of your browser window and watch the number change.
      </p>
    </DemoCard>
  );
};

/* ---------- 6. Fetching data (Practice, section 8) ---------- */
const fetchCode = `useEffect(() => {
  const controller = new AbortController();

  const load = async () => {
    const res = await fetch(\`/users/\${userId}\`, {
      signal: controller.signal,
    });
    const user = await res.json();
    setResult({ id: userId, user });
  };
  load();

  return () => controller.abort();
}, [userId]);`;

type User = {
  id: number;
  name: string;
  email: string;
  company: { name: string };
};
type Result = { id: number; user?: User; error?: string }; // remembers WHICH user it belongs to

export const FetchDemo = () => {
  const [userId, setUserId] = useState(1);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const controller = new AbortController(); // lets us cancel the request

    // The function given to useEffect cannot be async, so we define an async one inside
    const load = async () => {
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`,
          {
            signal: controller.signal,
          },
        );
        if (!res.ok) throw new Error(`Server said ${res.status}`); // fetch does not throw on 404/500
        const user: User = await res.json();
        setResult({ id: userId, user });
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return; // cancelled: ignore
        setResult({
          id: userId,
          error: err instanceof Error ? err.message : "Request failed",
        });
      }
    };
    load();

    return () => controller.abort(); // CLEANUP: cancel if the user clicks another id mid-request
  }, [userId]); // fetch again whenever userId changes

  // Loading is DERIVED, not stored: we are loading until the result matches the chosen id
  const isLoading = result === null || result.id !== userId;

  return (
    <DemoCard code={fetchCode} liveLabel={`userId = ${userId}`}>
      {[1, 2, 3, 4, 5].map((id) => (
        <button
          key={id}
          className={id === userId ? "selected" : ""}
          onClick={() => setUserId(id)}
        >
          User {id}
        </button>
      ))}
      {isLoading && <p className="small">Loading...</p>}
      {!isLoading && result?.error && (
        <p>Something went wrong: {result.error}</p>
      )}
      {!isLoading && result?.user && (
        <p>
          <strong>{result.user.name}</strong>
          <br />
          {result.user.email}
          <br />
          <span className="small">Works at {result.user.company.name}</span>
        </p>
      )}
      <p className="small">This demo needs an internet connection.</p>
    </DemoCard>
  );
};
