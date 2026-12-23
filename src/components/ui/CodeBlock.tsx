import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const TOKEN =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(const|let|return|function|if|else|new|typeof|import|from|export|async|await|true|false|null)\b|\b(useState|useEffect|useRef|useMemo|useCallback|useReducer|useContext)\b|(<\/?[A-Za-z][\w.]*)/g;

function highlight(line: string) {
  const parts: Array<{ text: string; className?: string }> = [];
  let cursor = 0;
  for (const match of line.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > cursor) parts.push({ text: line.slice(cursor, index) });
    const [full, comment, string, keyword, hook, jsx] = match;
    const className = comment
      ? "text-muted"
      : string
        ? "text-success"
        : keyword
          ? "text-violet"
          : hook
            ? "font-bold text-info"
            : jsx
              ? "text-info"
              : undefined;
    parts.push({ text: full, className });
    cursor = index + full.length;
  }
  if (cursor < line.length) parts.push({ text: line.slice(cursor) });
  if (parts.length === 0) parts.push({ text: line || " " });

  return parts.map((part, i) =>
    part.className ? (
      <span key={i} className={part.className}>
        {part.text}
      </span>
    ) : (
      <span key={i}>{part.text}</span>
    ),
  );
}

export function CodeBlock({
  code,
  highlightLine,
}: {
  code: string;
  highlightLine?: number;
}) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const lines = code.replace(/\n$/, "").split("\n");

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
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
    <div className="min-w-0">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="small">This demo</span>
        <button
          type="button"
          className="!m-0 inline-flex items-center gap-1.5"
          onClick={copy}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="!m-0">
        <code>
          {lines.map((line, index) => (
            <span
              key={index}
              className={
                highlightLine === index + 1
                  ? "inline rounded bg-primary/28 shadow-[0_0_0_3px_rgba(99,102,241,0.28)]"
                  : "inline"
              }
            >
              {highlight(line)}
              {index < lines.length - 1 ? "\n" : null}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
