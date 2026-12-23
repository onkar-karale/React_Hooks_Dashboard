import { useEffect, useState } from "react";
import { Check, Menu, X } from "lucide-react";
import { LessonNavProvider } from "./components/LessonNav";
import { lessons } from "./lessons";

const STORAGE_KEY = "react-hooks-visited";

function loadVisited(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === "string");
  } catch {
    return [];
  }
}

const App = () => {
  const [activeId, setActiveId] = useState(lessons[0].id);
  const [visited, setVisited] = useState<string[]>(loadVisited);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const active = lessons.find((lesson) => lesson.id === activeId) ?? lessons[0];
  const ActiveLesson = active.component;
  const mastered = lessons.filter((lesson) => visited.includes(lesson.id)).length;

  useEffect(() => {
    setVisited((prev) => {
      if (prev.includes(activeId)) return prev;
      const next = [...prev, activeId];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, [activeId]);

  const goTo = (id: string) => {
    setActiveId(id);
    setDrawerOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <LessonNavProvider value={{ activeId, lessons, goTo }}>
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)]">
        <header className="sticky top-0 z-20 flex items-center gap-2.5 border-b border-border-subtle bg-sidebar/88 px-4 py-3 backdrop-blur-lg md:hidden">
          <button
            type="button"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border border-border-subtle bg-surface-2 p-0 text-text"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open lessons"
          >
            <Menu size={18} />
          </button>
          <span className="font-bold text-heading">{active.title}</span>
        </header>

        {drawerOpen ? (
          <button
            type="button"
            className="fixed inset-0 z-30 cursor-pointer border-0 bg-black/50 p-0 md:hidden"
            aria-label="Close lessons"
            onClick={() => setDrawerOpen(false)}
          />
        ) : null}

        <aside
          className={`fixed top-0 left-0 z-40 h-screen w-[min(300px,86vw)] overflow-y-auto border-r border-border-subtle bg-glass px-3.5 py-[22px] backdrop-blur-[18px] transition-transform duration-300 ease-out md:sticky md:w-auto md:translate-x-0 ${
            drawerOpen ? "translate-x-0" : "-translate-x-[105%]"
          }`}
        >
          <div className="mb-3.5 ml-1.5 flex items-center justify-between gap-2">
            <h1 className="m-0 text-[1.25rem] font-bold tracking-[-0.03em] text-heading">
              React Hooks
            </h1>
            <button
              type="button"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border border-border-subtle bg-surface-2 p-0 text-text md:hidden"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close lessons"
            >
              <X size={18} />
            </button>
          </div>
          <div className="mx-1.5 mb-4">
            <div className="mb-1.5 text-[0.75rem] tracking-[0.04em] text-muted uppercase">
              {mastered} / {lessons.length} mastered
            </div>
            <div
              className="h-1 overflow-hidden rounded-full bg-white/8"
              role="progressbar"
              aria-valuenow={mastered}
              aria-valuemin={0}
              aria-valuemax={lessons.length}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-[width] duration-300"
                style={{ width: `${(mastered / lessons.length) * 100}%` }}
              />
            </div>
          </div>
          <nav className="flex flex-col gap-1">
            {lessons.map((lesson, index) => {
              const seen = visited.includes(lesson.id);
              const isActive = lesson.id === activeId;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg border-0 px-3 py-2.5 text-left font-[inherit] transition-colors ${
                    isActive
                      ? "bg-primary text-on-primary"
                      : "bg-transparent text-muted hover:bg-primary-soft hover:text-text"
                  }`}
                  onClick={() => goTo(lesson.id)}
                >
                  <span>
                    {index + 1}. {lesson.title}
                  </span>
                  {seen ? <Check size={14} aria-label="Visited" /> : null}
                </button>
              );
            })}
          </nav>
        </aside>

        <main
          key={activeId}
          className="animate-lesson-in max-w-full min-w-0 p-4 md:px-12 md:pt-10 md:pb-[72px]"
        >
          <ActiveLesson />
        </main>
      </div>
    </LessonNavProvider>
  );
};

export default App;
