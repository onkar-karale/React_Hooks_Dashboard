import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Copy,
  Sparkles,
} from "lucide-react";
import { lessons as allLessons } from "../lessons";
import { useLessonNav } from "./lessonNavContext";

type LessonLayoutProps = {
  title: string;
  summary: string;
  children: ReactNode;
};

const persona: Record<string, { name: string; emoji: string; color: string }> =
  {
    intro: { name: "The mental model", emoji: "✦", color: "mint" },
    "use-state": { name: "The memory notebook", emoji: "📓", color: "yellow" },
    "use-effect": { name: "The sync engine", emoji: "⚡", color: "coral" },
    "use-context": {
      name: "The global broadcast",
      emoji: "◉",
      color: "violet",
    },
    "use-ref": { name: "The stealth vault", emoji: "▣", color: "blue" },
    "use-reducer": { name: "Mission control", emoji: "⌘", color: "yellow" },
    "use-callback": {
      name: "The cache champion",
      emoji: "↗",
      color: "mint",
    },
    "use-memo": { name: "The cache champion", emoji: "◌", color: "violet" },
    "custom-hooks": { name: "The pattern maker", emoji: "✳", color: "coral" },
  };

const LessonLayout = ({ title, summary, children }: LessonLayoutProps) => {
  const { lessons, activeId, goTo, visited, toggleVisited } = useLessonNav();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const index = lessons.findIndex((lesson) => lesson.id === activeId);
  const prev = index > 0 ? lessons[index - 1] : null;
  const next =
    index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null;
  const completed = visited.includes(activeId);
  const currentPersona = persona[activeId] ?? persona.intro;
  const currentEntry = allLessons.find((lesson) => lesson.id === activeId);
  const minutes = currentEntry?.readTime ?? 4;

  const copySignature = async () => {
    const text = currentEntry?.signature ?? `// React Hooks · ${title}`;
    try {
      await navigator.clipboard?.writeText(text);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="lesson-article">
      <div className="lesson-topline">
        <span className="eyebrow">
          Hook {String(index + 1).padStart(2, "0")} of{" "}
          {String(lessons.length).padStart(2, "0")}{" "}
          <span className="text-muted">/ field guide</span>
        </span>
        <span className="edition-mark">THE REACT ISSUE · 2026</span>
      </div>

      <div className="lesson-hero">
        <div className="lesson-hero-copy">
          <div className={`persona-badge ${currentPersona.color}`}>
            <span>{currentPersona.emoji}</span> {currentPersona.name}
          </div>
          <h2 className="lesson-title" data-testid="lesson-header-title">
            {title}
          </h2>
          <p className="lesson-summary">{summary}</p>
          <div className="lesson-meta">
            <span>
              <Clock3 size={14} aria-hidden="true" /> {minutes} min read
            </span>
            <span className="meta-dot" aria-hidden="true" />
            <span>Interactive dispatch</span>
          </div>
        </div>
        <div className="hero-index" aria-hidden="true">
          <span>№</span>
          <strong>{String(index + 1).padStart(2, "0")}</strong>
          <small>/ {String(lessons.length).padStart(2, "0")}</small>
        </div>
      </div>

      <div className="lesson-actions">
        <button
          type="button"
          className={`completion-button ${completed ? "is-complete" : ""}`}
          onClick={() => toggleVisited(activeId)}
          data-testid="lesson-toggle-completed-button"
        >
          {completed ? <Check size={15} /> : <Sparkles size={15} />}
          {completed ? "Hook mastered" : "Mark as mastered"}
        </button>
        <button
          type="button"
          className="ghost-action"
          onClick={copySignature}
          data-testid="lesson-copy-signature-button"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Signature copied" : "Copy signature"}
        </button>
      </div>

      <div className="lesson-body min-w-0 rounded-2xl border border-border-subtle bg-glass p-4 shadow-[0_20px_50px_rgba(0,0,0,0.24)] backdrop-blur-lg md:p-8">
        {children}
      </div>

      <footer className="lesson-footer mt-5 flex justify-between gap-3">
        {prev ? (
          <button
            type="button"
            className="pagination-button"
            onClick={() => goTo(prev.id)}
            data-testid="lesson-prev-button"
          >
            <ChevronLeft size={16} aria-hidden="true" />
            <span>
              <small>Previous dispatch</small>
              {prev.title}
            </span>
          </button>
        ) : (
          <span />
        )}
        {next ? (
          <button
            type="button"
            className="pagination-button next"
            onClick={() => goTo(next.id)}
            data-testid="lesson-next-button"
          >
            <span>
              <small>Next dispatch</small>
              {next.title}
            </span>
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        ) : null}
      </footer>
    </article>
  );
};

export default LessonLayout;
