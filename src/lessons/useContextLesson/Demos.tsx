import { createContext, useContext, useState, type ReactNode } from "react";
import { DemoCard } from "../../components/ui/DemoCard";

const drillingCode = `// With props: middle components carry user
<Component2 user={user} />

// With context: skip the middlemen
const UserContext = createContext("Linus");
const user = useContext(UserContext);`;

const broadcastCode = `const UserContext = createContext("nobody");

function App() {
  const [user, setUser] = useState("Linus");
  return (
    <UserContext.Provider value={user}>
      <MiddleBox /> {/* 0 props */}
    </UserContext.Provider>
  );
}

function LeafBox() {
  const user = useContext(UserContext);
  return <p>Hello {user} again!</p>;
}`;

const themeCode = `const ThemeContext = createContext(null);

function ThemeProvider({ children }) {
  const [mode, setMode] = useState("dark");
  const toggle = () =>
    setMode((m) => (m === "dark" ? "light" : "dark"));
  return (
    <ThemeContext.Provider value={{ mode, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}`;

const defaultValueCode = `const GreetingContext = createContext("Guest");

function Greeting() {
  const who = useContext(GreetingContext);
  return <p>Hello, {who}!</p>;
}`;

const nearestCode = `const LevelContext = createContext(0);

function Section({ children }) {
  const level = useContext(LevelContext);
  return (
    <LevelContext.Provider value={level + 1}>
      {children}
    </LevelContext.Provider>
  );
}`;

/* ============================================================
   DEMO 1: Prop drilling vs context (a visual explainer)
   ============================================================ */
const NAMES = ["Linus", "Ada", "Grace"];
const LEVELS = ["Component1", "Component2", "Component3", "Component4"];

type Mode = "props" | "context";
type Role = "owns" | "relay" | "ignores" | "uses";

const roleOf = (depth: number, mode: Mode): Role => {
  if (depth === 0) return "owns";
  if (depth === LEVELS.length - 1) return "uses";
  return mode === "props" ? "relay" : "ignores";
};

const tagText = (role: Role, mode: Mode) => {
  if (role === "owns") return "owns the state";
  if (role === "uses")
    return mode === "props" ? "receives the prop" : "useContext(UserContext)";
  if (role === "relay") return "forced to pass user along";
  return "knows nothing, needs nothing";
};

type LayerProps = { depth: number; mode: Mode; user: string };

const ROLE_BOX: Record<Role, string> = {
  owns: "border-success bg-surface",
  relay: "border-warning bg-warning-soft",
  ignores: "border-dashed border-border-subtle bg-surface",
  uses: "border-info bg-surface",
};

const ROLE_TAG: Record<Role, string> = {
  owns: "bg-success-soft text-success",
  relay: "bg-warning-soft text-warning",
  ignores: "bg-primary-soft text-accent",
  uses: "bg-primary-soft text-info",
};

function Layer({ depth, mode, user }: LayerProps) {
  const role = roleOf(depth, mode);
  const isBottom = depth === LEVELS.length - 1;
  return (
    <div className={`mt-2 rounded-[10px] border px-3 py-2.5 ${ROLE_BOX[role]}`}>
      <div className="flex flex-wrap items-center gap-2">
        <strong>{LEVELS[depth]}</strong>
        <span className={`rounded-full px-2 py-0.5 text-[0.72rem] ${ROLE_TAG[role]}`}>
          {tagText(role, mode)}
        </span>
      </div>
      {isBottom ? (
        <p className="mt-1.5 mb-0">Hello {user} again!</p>
      ) : (
        <Layer depth={depth + 1} mode={mode} user={user} />
      )}
    </div>
  );
}

export function DrillingDemo() {
  const [mode, setMode] = useState<Mode>("props");
  const [i, setI] = useState(0);
  const user = NAMES[i];
  const relays = mode === "props" ? LEVELS.length - 2 : 0;

  return (
    <DemoCard code={drillingCode} liveLabel={`mode = ${mode} · relays = ${relays}`}>
      <div>
        <button
          className={mode === "props" ? "selected" : ""}
          onClick={() => setMode("props")}
        >
          Without context (props)
        </button>
        <button
          className={mode === "context" ? "selected" : ""}
          onClick={() => setMode("context")}
        >
          With context
        </button>
      </div>
      <p className="mt-2.5 mb-2 text-[0.85rem] text-muted">
        Middle components forced to carry <code>user</code> without needing it:{" "}
        <strong className="text-base text-warning">{relays}</strong>
      </p>
      <button onClick={() => setI((i + 1) % NAMES.length)}>
        Change user (now: {user})
      </button>
      <Layer depth={0} mode={mode} user={user} />
    </DemoCard>
  );
}

/* ============================================================
   DEMO 2: The real thing, a working Provider and consumer
   ============================================================ */
const UserContext = createContext<string>("nobody");

function MiddleBox() {
  // Notice: no props at all. This component does not know user exists.
  return (
    <div className={`mt-2 rounded-[10px] border px-3 py-2.5 ${ROLE_BOX.ignores}`}>
      <div className="flex flex-wrap items-center gap-2">
        <strong>Component2</strong>
        <span className={`rounded-full px-2 py-0.5 text-[0.72rem] ${ROLE_TAG.ignores}`}>
          receives 0 props
        </span>
      </div>
      <LeafBox />
    </div>
  );
}

function LeafBox() {
  const user = useContext(UserContext);
  return (
    <div className={`mt-2 rounded-[10px] border px-3 py-2.5 ${ROLE_BOX.uses}`}>
      <div className="flex flex-wrap items-center gap-2">
        <strong>Component3</strong>
        <span className={`rounded-full px-2 py-0.5 text-[0.72rem] ${ROLE_TAG.uses}`}>
          useContext(UserContext)
        </span>
      </div>
      <p className="mt-1.5 mb-0">Hello {user} again!</p>
    </div>
  );
}

export function BroadcastDemo() {
  const [user, setUser] = useState("Linus");
  return (
    <DemoCard code={broadcastCode} liveLabel={`user = "${user}"`}>
      <UserContext.Provider value={user}>
        <div className={`mt-2 rounded-[10px] border px-3 py-2.5 ${ROLE_BOX.owns}`}>
          <div className="flex flex-wrap items-center gap-2">
            <strong>Component1</strong>
            <span className={`rounded-full px-2 py-0.5 text-[0.72rem] ${ROLE_TAG.owns}`}>
              Provider broadcasting "{user}"
            </span>
          </div>
          <p>
            <input
              value={user}
              onChange={(e) => setUser(e.target.value)}
              aria-label="User name"
              placeholder="Type a name"
            />
          </p>
          <p>Hello {user}!</p>
          <MiddleBox />
        </div>
      </UserContext.Provider>
    </DemoCard>
  );
}

/* ============================================================
   DEMO 3: Share the setter too (theme switch)
   Also shows the "custom Provider + custom hook" pattern.
   ============================================================ */
type ThemeValue = { mode: "light" | "dark"; toggle: () => void };

const ThemeContext = createContext<ThemeValue | null>(null);

function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeValue["mode"]>("dark");
  const toggle = () => setMode((m) => (m === "dark" ? "light" : "dark"));
  return (
    <ThemeContext.Provider value={{ mode, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}

function ThemeButton() {
  const { mode, toggle } = useTheme();
  return (
    <button onClick={toggle}>
      Switch to {mode === "dark" ? "light" : "dark"}
    </button>
  );
}

function ThemeCard() {
  const { mode } = useTheme();
  return (
    <div
      className={`mt-2 rounded-[10px] border border-border-subtle p-3.5 transition-colors duration-200 ${
        mode === "dark"
          ? "bg-code-bg text-code-text"
          : "bg-text text-bg"
      }`}
    >
      <strong>I am a card far away from the button.</strong>
      <p className="mt-1 mb-0">Current theme: {mode}</p>
    </div>
  );
}

export function ThemeDemo() {
  return (
    <ThemeProvider>
      <DemoCard code={themeCode} liveLabel="shared state + setter">
        <ThemeButton />
        <ThemeCard />
      </DemoCard>
    </ThemeProvider>
  );
}

/* ============================================================
   DEMO 4: The default value
   ============================================================ */
const GreetingContext = createContext<string>("Guest (the default value)");

function Greeting() {
  const who = useContext(GreetingContext);
  return (
    <p>
      Hello, <strong>{who}</strong>!
    </p>
  );
}

export function DefaultValueDemo() {
  const [wrapped, setWrapped] = useState(false);
  return (
    <DemoCard
      code={defaultValueCode}
      liveLabel={wrapped ? "Provider ON" : "Provider OFF"}
    >
      <button
        className={wrapped ? "selected" : ""}
        onClick={() => setWrapped(!wrapped)}
      >
        {wrapped ? "Provider is ON" : "Provider is OFF"} (click to toggle)
      </button>
      {wrapped ? (
        <GreetingContext.Provider value="Linus">
          <Greeting />
        </GreetingContext.Provider>
      ) : (
        <Greeting />
      )}
    </DemoCard>
  );
}

/* ============================================================
   DEMO 5: The closest Provider wins (nested Providers)
   ============================================================ */
const LevelContext = createContext<number>(0);

function LevelBadge({ label }: { label: string }) {
  const level = useContext(LevelContext);
  return (
    <div className={`mt-2 rounded-[10px] border px-3 py-2.5 ${ROLE_BOX.uses}`}>
      {label}: level <strong>{level}</strong>
    </div>
  );
}

function Section({ children }: { children: ReactNode }) {
  const level = useContext(LevelContext);
  return (
    <LevelContext.Provider value={level + 1}>{children}</LevelContext.Provider>
  );
}

export function NearestProviderDemo() {
  return (
    <DemoCard code={nearestCode} liveLabel="nested Providers">
      <LevelBadge label="Outside every Section" />
      <Section>
        <LevelBadge label="Inside 1 Section" />
        <Section>
          <LevelBadge label="Inside 2 Sections" />
        </Section>
      </Section>
    </DemoCard>
  );
}
