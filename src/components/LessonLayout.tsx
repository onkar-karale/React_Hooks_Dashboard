import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLessonNav } from "./LessonNav";

type LessonLayoutProps = {
  title: string;
  summary: string;
  children: ReactNode;
};

const LessonLayout = ({ title, summary, children }: LessonLayoutProps) => {
  const { lessons, activeId, goTo } = useLessonNav();
  const index = lessons.findIndex((lesson) => lesson.id === activeId);
  const prev = index > 0 ? lessons[index - 1] : null;
  const next =
    index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null;

  return (
    <article>
      <h2 className="m-0 mb-1.5 text-[1.6rem] leading-[1.15] font-bold tracking-[-0.04em] text-accent md:text-[2rem]">
        {title}
      </h2>
      <p className="m-0 mb-[22px] max-w-[62ch] text-[1.05rem] text-muted">
        {summary}
      </p>
      <div className="lesson-body min-w-0 rounded-2xl border border-border-subtle bg-glass p-4 shadow-[0_20px_50px_rgba(0,0,0,0.18)] backdrop-blur-lg md:p-7">
        {children}
      </div>
      <footer className="mt-[18px] flex justify-between gap-3">
        {prev ? (
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-glass px-3.5 py-2.5 font-[inherit] text-text transition-colors hover:border-primary hover:bg-primary-hover"
            onClick={() => goTo(prev.id)}
          >
            <ChevronLeft size={16} />
            Previous hook
          </button>
        ) : (
          <span />
        )}
        {next ? (
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-glass px-3.5 py-2.5 font-[inherit] text-text transition-colors hover:border-primary hover:bg-primary-hover"
            onClick={() => goTo(next.id)}
          >
            Next hook
            <ChevronRight size={16} />
          </button>
        ) : null}
      </footer>
    </article>
  );
};

export default LessonLayout;
