import { useState } from "react";
import { Callout } from "../../components/ui/Callout";
import { DemoCard } from "../../components/ui/DemoCard";
import {
  VersionToggle,
  type DemoVersion,
} from "../../components/ui/VersionToggle";

const scoreboardCode = `const [runs, setRuns] = useState(0);

<button onClick={() => setRuns((prev) => prev + 1)}>+1</button>
<button onClick={() => setRuns((prev) => prev + 4)}>+4</button>
<button onClick={() => setRuns((prev) => prev + 6)}>+6</button>
<button onClick={() => setRuns(0)}>New match</button>`;

const colorCode = `const [color, setColor] = useState("red");

const pick = (next) => {
  setColor(next);
};

<p>My favorite color is {color}</p>
<button onClick={() => pick("blue")}>blue</button>`;

const typesCode = `const [name, setName] = useState("");
const [quantity, setQuantity] = useState(1);
const [isOn, setIsOn] = useState(false);

<input value={name} onChange={(e) => setName(e.target.value)} />
<button onClick={() => setQuantity((prev) => prev + 1)}>+</button>
<button onClick={() => setIsOn((prev) => !prev)}>Toggle lamp</button>`;

const listCode = `const [items, setItems] = useState(["Milk", "Bread"]);
const [draft, setDraft] = useState("");

const addItem = () => {
  const text = draft.trim();
  if (text === "") return;
  setItems((prev) => [...prev, text]);
  setDraft("");
};

const removeItem = (index) => {
  setItems((prev) => prev.filter((_, i) => i !== index));
};`;

const carCode = `const [car, setCar] = useState(initialCar);

// Common mistake: the new object replaces the old one.
setCar({ color: "blue" });

// Working version: copy every field, then override color.
setCar((prev) => ({ ...prev, color: "blue" }));`;

const previousCode = `// Common mistake: every call reads the same snapshot.
setCount(count + 1);
setCount(count + 1);
setCount(count + 1); // still 1

// Working version: each call receives the latest queued value.
setCount((prev) => prev + 1);
setCount((prev) => prev + 1);
setCount((prev) => prev + 1); // 3`;

const snapshotCode = `const [count, setCount] = useState(0);

const handleClick = () => {
  setCount(count + 1);
  // count is still the old photograph on this line
};`;

const derivedCode = `const [first, setFirst] = useState("Onkar");
const [last, setLast] = useState("K");

const fullName = \`\${first} \${last}\`.trim();`;

/* ---------- 1. Scoreboard (Understand, section 1) ---------- */
export const Scoreboard = () => {
  const [runs, setRuns] = useState(0);
  const [line, setLine] = useState<number | undefined>();

  return (
    <DemoCard
      code={scoreboardCode}
      liveLabel={`runs = ${runs}`}
      highlightLine={line}
    >
      <div className="mr-3.5 mb-2 inline-flex flex-col items-center rounded-[10px] border-2 border-border-subtle bg-code-bg px-6 py-2 align-middle">
        <span className="text-[0.7rem] tracking-[0.25em] text-warning">
          RUNS
        </span>
        <span className="font-mono text-[2.6rem] leading-[1.1] text-danger">
          {runs}
        </span>
      </div>
      <button
        onClick={() => {
          setRuns((prev) => prev + 1);
          setLine(3);
        }}
      >
        +1
      </button>
      <button
        onClick={() => {
          setRuns((prev) => prev + 4);
          setLine(4);
        }}
      >
        +4
      </button>
      <button
        onClick={() => {
          setRuns((prev) => prev + 6);
          setLine(5);
        }}
      >
        +6
      </button>
      <button
        onClick={() => {
          setRuns(0);
          setLine(6);
        }}
      >
        New match
      </button>
    </DemoCard>
  );
};

/* ---------- 2. Four steps with a replay log (Understand, section 3) ---------- */
export const FourStepsDemo = () => {
  const [color, setColor] = useState("red");
  const [log, setLog] = useState<string[]>([]);
  const [line, setLine] = useState<number | undefined>();

  const pick = (next: string) => {
    setColor(next);
    setLog((prev) => [
      `setColor("${next}") and React redrew the screen`,
      ...prev,
    ]);
    setLine(1);
  };

  return (
    <DemoCard
      code={colorCode}
      liveLabel={`color = "${color}"`}
      highlightLine={line}
    >
      <p className="color-line">
        My favorite color is <strong style={{ color }}>{color}</strong>!
      </p>
      {["red", "blue", "pink", "green"].map((c) => (
        <button key={c} onClick={() => pick(c)}>
          {c}
        </button>
      ))}

      <p className="small">Replay log (newest first):</p>
      <ul className="log">
        {log.length === 0 && <li>Nothing yet. Click a colour.</li>}
        {log.slice(0, 5).map((entry, i) => (
          <li key={log.length - i}>
            #{log.length - i}: {entry}
          </li>
        ))}
      </ul>
    </DemoCard>
  );
};

/* ---------- 3. String, number and boolean (Practice, section 5) ---------- */
export const BasicTypesDemo = () => {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isOn, setIsOn] = useState(false);
  const [line, setLine] = useState<number | undefined>();

  return (
    <DemoCard
      code={typesCode}
      liveLabel={`name="${name || "…"}" · qty=${quantity} · on=${isOn}`}
      highlightLine={line}
    >
      <p>
        <strong>String:</strong>
      </p>
      <input
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setLine(1);
        }}
        placeholder="Type your name"
      />
      <p>Hello, {name === "" ? "stranger" : name}!</p>

      <p>
        <strong>Number:</strong>
      </p>
      <button
        onClick={() => {
          setQuantity((prev) => Math.max(1, prev - 1));
          setLine(2);
        }}
      >
        -
      </button>
      <strong>{quantity}</strong>
      <button
        className="ml"
        onClick={() => {
          setQuantity((prev) => prev + 1);
          setLine(6);
        }}
      >
        +
      </button>
      <p className="small">
        Total for {quantity} item(s) at 50 each: {quantity * 50}
      </p>

      <p>
        <strong>Boolean:</strong>
      </p>
      <button
        onClick={() => {
          setIsOn((prev) => !prev);
          setLine(3);
        }}
      >
        Toggle lamp
      </button>
      <span
        className={`mx-2 inline-block h-[18px] w-[18px] rounded-full border border-border-subtle align-middle ${
          isOn
            ? "bg-warning shadow-[0_0_14px_var(--color-warning)]"
            : "bg-surface-2"
        }`}
      />
      {isOn ? "ON" : "OFF"}
    </DemoCard>
  );
};

/* ---------- 4. Array: shopping list (Practice, section 6) ---------- */
export const ShoppingList = () => {
  const [items, setItems] = useState<string[]>(["Milk", "Bread"]);
  const [draft, setDraft] = useState("");
  const [line, setLine] = useState<number | undefined>();

  const addItem = () => {
    const text = draft.trim();
    if (text === "") return;
    setItems((prev) => [...prev, text]);
    setDraft("");
    setLine(7);
  };

  const removeItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
    setLine(12);
  };

  return (
    <DemoCard
      code={listCode}
      liveLabel={`${items.length} item(s)`}
      highlightLine={line}
    >
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addItem()}
        placeholder="Add an item and press Enter"
      />
      <button className="ml" onClick={addItem}>
        Add
      </button>

      <ul className="mt-2.5 mb-1 flex list-none flex-wrap gap-1.5 p-0">
        {items.length === 0 && <li className="small">The list is empty.</li>}
        {items.map((item, i) => (
          <li
            className="chip inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-2 py-1 pr-1.5 pl-3"
            key={`${item}-${i}`}
          >
            {item}
            <button onClick={() => removeItem(i)} aria-label={`Remove ${item}`}>
              x
            </button>
          </li>
        ))}
      </ul>
      <p className="small">{items.length} item(s) in state</p>
    </DemoCard>
  );
};

/* ---------- 5. Object: the car and the spread operator (Practice, section 7) ---------- */
type Car = { brand: string; model: string; year: string; color: string };
const initialCar: Car = {
  brand: "Ford",
  model: "Mustang",
  year: "1964",
  color: "red",
};

export const CarDemo = () => {
  const [car, setCar] = useState<Car>(initialCar);
  const [version, setVersion] = useState<DemoVersion>("working");
  const [line, setLine] = useState<number | undefined>();

  const paintWrong = () => {
    setCar({ color: "blue" } as Car);
    setLine(4);
  };
  const paintRight = () => {
    setCar((prev) => ({ ...prev, color: "blue" }));
    setLine(7);
  };

  const choose = (next: DemoVersion) => {
    setVersion(next);
    setCar(initialCar);
    setLine(next === "mistake" ? 4 : 7);
  };

  return (
    <DemoCard
      code={carCode}
      liveLabel={`${car.brand || "(gone)"} ${car.model || ""} ${car.color}`}
      highlightLine={line}
    >
      <VersionToggle value={version} onChange={choose} />
      <p className="color-line">
        My <strong>{car.brand || "(gone!)"}</strong>: a{" "}
        <span
          className="mr-1.5 inline-block h-3.5 w-3.5 rounded-[3px] border border-border-subtle align-middle"
          style={{ background: car.color }}
        />
        <strong>{car.color}</strong> {car.model || "(gone!)"} from{" "}
        {car.year || "(gone!)"}.
      </p>
      {version === "mistake" ? (
        <button onClick={paintWrong}>Paint blue</button>
      ) : (
        <button onClick={paintRight}>Paint blue</button>
      )}
      <button
        onClick={() => {
          setCar(initialCar);
          setLine(1);
        }}
      >
        Reset
      </button>
      <Callout tone={version === "mistake" ? "warning" : "info"}>
        {version === "mistake"
          ? "Passing a new object replaces the whole value, so brand, model, and year disappear."
          : "Copy the previous object with the spread, then override only the field that changed."}
      </Callout>
    </DemoCard>
  );
};

/* ---------- 6. Previous state: the +3 experiment (Practice, section 8) ---------- */
export const PreviousStateDemo = () => {
  const [version, setVersion] = useState<DemoVersion>("working");
  const [count, setCount] = useState(0);
  const [line, setLine] = useState<number | undefined>();

  const addThreeWrong = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    setLine(2);
  };

  const addThreeRight = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setLine(7);
  };

  const choose = (next: DemoVersion) => {
    setVersion(next);
    setCount(0);
    setLine(next === "mistake" ? 2 : 7);
  };

  return (
    <DemoCard
      code={previousCode}
      liveLabel={`count = ${count}`}
      highlightLine={line}
    >
      <VersionToggle value={version} onChange={choose} />
      <span className={version === "mistake" ? "badge bad" : "badge good"}>
        {version === "mistake" ? "setCount(count + 1)" : "setCount(prev => prev + 1)"}
      </span>
      <p className="color-line">
        <strong>{count}</strong>
      </p>
      <button onClick={version === "mistake" ? addThreeWrong : addThreeRight}>
        Add 3
      </button>
      <button
        onClick={() => {
          setCount(0);
          setLine(1);
        }}
      >
        Reset
      </button>
      <Callout tone={version === "mistake" ? "warning" : "info"}>
        {version === "mistake"
          ? "Three calls read the same snapshot, so the count becomes 1, not 3."
          : "Pass a function when the next value depends on the previous one, and the updates stack."}
      </Callout>
    </DemoCard>
  );
};

/* ---------- 7. Snapshot (Practice, section 9) ---------- */
export const SnapshotDemo = () => {
  const [count, setCount] = useState(0);
  const [report, setReport] = useState("Press the button.");
  const [line, setLine] = useState<number | undefined>();

  const handleClick = () => {
    setCount(count + 1);
    setReport(
      `Right after setCount(count + 1), the variable count still said ${count}.`,
    );
    setLine(4);
  };

  const reset = () => {
    setCount(0);
    setReport("Press the button.");
    setLine(1);
  };

  return (
    <DemoCard
      code={snapshotCode}
      liveLabel={`count = ${count}`}
      highlightLine={line}
    >
      <p className="color-line">
        count on screen: <strong>{count}</strong>
      </p>
      <button onClick={handleClick}>Add 1 and report</button>
      <button onClick={reset}>Reset</button>
      <p className="small">{report}</p>
    </DemoCard>
  );
};

/* ---------- 8. Derived value (Practice, section 10) ---------- */
export const DerivedDemo = () => {
  const [first, setFirst] = useState("Onkar");
  const [last, setLast] = useState("K");
  const [line, setLine] = useState<number | undefined>();
  const fullName = `${first} ${last}`.trim();

  return (
    <DemoCard
      code={derivedCode}
      liveLabel={`fullName = "${fullName || ""}"`}
      highlightLine={line}
    >
      <input
        value={first}
        onChange={(e) => {
          setFirst(e.target.value);
          setLine(4);
        }}
        placeholder="First name"
      />
      <input
        className="ml"
        value={last}
        onChange={(e) => {
          setLast(e.target.value);
          setLine(4);
        }}
        placeholder="Last name"
      />
      <p className="color-line">
        Full name: <strong>{fullName || "(empty)"}</strong>
      </p>
    </DemoCard>
  );
};
