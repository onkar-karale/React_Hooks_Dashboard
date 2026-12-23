import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Compass,
  Filter,
  Menu,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { LessonNavProvider } from "./components/LessonNav";
import { lessonCategories, lessons, type LessonCategory } from "./lessons";

const STORAGE_KEY = "react-hooks-mastered";

function loadMastered(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === "string");
  } catch {
    return [];
  }
}

function saveMastered(next: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors (private mode, quota, etc.)
  }
}

const App = () => {
  const [activeId, setActiveId] = useState(lessons[0].id);
  const [visited, setVisited] = useState<string[]>(loadMastered);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | LessonCategory>("All");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeIndex = Math.max(
    0,
    lessons.findIndex((lesson) => lesson.id === activeId),
  );
  const active = lessons[activeIndex] ?? lessons[0];
  const ActiveLesson = active.component;
  const mastered = lessons.filter((lesson) => visited.includes(lesson.id)).length;
  const progressPercent = Math.round((mastered / lessons.length) * 100);
  const isAllComplete = mastered === lessons.length;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (window.innerWidth < 768) {
          setDrawerOpen(true);
        }
        window.requestAnimationFrame(() => searchInputRef.current?.focus());
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredLessons = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return lessons.filter((lesson) => {
      const matchesCategory = category === "All" || lesson.category === category;
      if (!matchesCategory) return false;
      if (!trimmed) return true;
      return (
        lesson.title.toLowerCase().includes(trimmed) ||
        lesson.subtitle.toLowerCase().includes(trimmed) ||
        lesson.category.toLowerCase().includes(trimmed)
      );
    });
  }, [category, query]);

  const goTo = (id: string) => {
    setActiveId(id);
    setDrawerOpen(false);
    window.scrollTo(0, 0);
  };

  const toggleVisited = (id: string) => {
    setVisited((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      saveMastered(next);
      return next;
    });
  };

  const resetNotes = () => {
    setVisited([]);
    saveMastered([]);
  };

  return (
    <LessonNavProvider
      value={{ activeId, lessons, goTo, visited, toggleVisited }}
    >
      <div className="app-shell grid min-h-screen grid-cols-1 md:grid-cols-[292px_minmax(0,1fr)]">
        <header className="mobile-header sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-border-subtle bg-sidebar/90 px-4 py-3 backdrop-blur-xl md:hidden">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              className="icon-button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open lessons"
              data-testid="mobile-menu-trigger"
            >
              <Menu size={18} />
            </button>
            <span className="truncate font-semibold text-heading">
              {active.title}
            </span>
          </div>
          <span className="shrink-0 font-mono text-[0.68rem] tracking-[0.18em] text-muted">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(lessons.length).padStart(2, "0")}
          </span>
        </header>

        {drawerOpen ? (
          <button
            type="button"
            className="fixed inset-0 z-30 cursor-pointer border-0 bg-black/50 p-0 md:hidden"
            aria-label="Close lessons"
            onClick={() => setDrawerOpen(false)}
            data-testid="mobile-drawer-overlay"
          />
        ) : null}

        <aside
          className={`lesson-sidebar fixed top-0 left-0 z-40 flex h-screen w-[min(320px,88vw)] flex-col overflow-y-auto border-r border-border-subtle bg-glass px-5 py-6 backdrop-blur-[18px] transition-transform duration-300 ease-out md:sticky md:w-auto md:translate-x-0 ${
            drawerOpen ? "translate-x-0" : "-translate-x-[105%]"
          }`}
        >
          <div className="mb-8 flex items-start justify-between gap-2">
            <div>
              <p className="m-0 font-mono text-[0.65rem] font-medium tracking-[0.2em] text-accent uppercase">
                Field dispatch · 2026
              </p>
              <h1 className="m-0 mt-1.5 text-heading">
                React Hooks<span className="text-accent">.</span>
              </h1>
              <p className="m-0 mt-2 text-xs leading-relaxed text-muted">
                A hands-on reading room for modern UI.
              </p>
            </div>
            <button
              type="button"
              className="icon-button md:hidden"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close lessons"
              data-testid="mobile-drawer-close"
            >
              <X size={18} />
            </button>
          </div>

          <section className="mastery-card mb-6" aria-label="Progress">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="eyebrow m-0">Your field notes</p>
                <div className="mt-2 font-serif text-2xl leading-none font-bold text-heading">
                  {mastered}{" "}
                  <span className="font-serif font-normal text-muted">
                    / {lessons.length}
                  </span>
                </div>
                <p className="m-0 mt-1.5 text-xs text-muted">hooks mastered</p>
              </div>
              <div className="progress-orb" aria-hidden="true">
                {progressPercent}%
              </div>
            </div>
            <div
              className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"
              role="progressbar"
              aria-valuenow={mastered}
              aria-valuemin={0}
              aria-valuemax={lessons.length}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-warning transition-[width] duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </section>

          <div className="mb-4">
            <label className="search-field">
              <Search size={15} aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Find a hook..."
                aria-label="Find a hook"
              />
              <kbd>⌘ K</kbd>
            </label>
          </div>

          <div
            className="filter-bar mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 pb-2"
            role="group"
            aria-label="Filter hooks by category"
          >
            <Filter size={13} className="shrink-0 text-muted" aria-hidden="true" />
            {lessonCategories.map((item) => {
              const selected = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  className={`filter-pill ${selected ? "is-selected" : ""}`}
                  aria-pressed={selected}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <nav className="flex flex-1 flex-col gap-1.5" aria-label="React hooks">
            {filteredLessons.length === 0 ? (
              <p className="m-0 rounded-xl border border-dashed border-border-subtle px-3 py-4 text-center text-xs text-muted">
                No hooks match &ldquo;{query}&rdquo;.
              </p>
            ) : (
              filteredLessons.map((lesson) => {
                const lessonIndex = lessons.findIndex(
                  (entry) => entry.id === lesson.id,
                );
                const seen = visited.includes(lesson.id);
                const isActive = lesson.id === activeId;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    className={`lesson-nav-item ${isActive ? "is-active" : ""}`}
                    onClick={() => goTo(lesson.id)}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span className={`lesson-number ${lesson.accent}`}>
                      {String(lessonIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="lesson-nav-title">{lesson.title}</span>
                      <span className="lesson-nav-meta">
                        {lesson.subtitle} · {lesson.category}
                      </span>
                    </span>
                    {seen ? (
                      <Check
                        size={14}
                        className="shrink-0 text-success"
                        aria-label="Mastered"
                      />
                    ) : isActive ? (
                      <ArrowRight
                        size={14}
                        className="shrink-0 text-accent"
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                );
              })
            )}
          </nav>

          <footer className="sidebar-footer mt-8 border-t border-border-subtle pt-4">
            <div className="flex items-start gap-2.5 text-xs leading-relaxed">
              {isAllComplete ? (
                <Sparkles
                  size={15}
                  className="mt-0.5 shrink-0 text-warning"
                  aria-hidden="true"
                />
              ) : (
                <Compass
                  size={15}
                  className="mt-0.5 shrink-0 text-accent"
                  aria-hidden="true"
                />
              )}
              <p className="m-0">
                {isAllComplete
                  ? "Curriculum complete. You made the browser your lab."
                  : "Keep exploring — the next idea is one click away."}
              </p>
            </div>
            <button
              type="button"
              className="reset-button mt-4"
              onClick={resetNotes}
            >
              <RotateCcw size={13} aria-hidden="true" />
              Reset field notes
            </button>
          </footer>
        </aside>

        <main
          key={activeId}
          className="main-canvas animate-lesson-in max-w-full min-w-0 px-4 pt-5 pb-20 sm:px-8 md:px-12 md:pt-12"
        >
          <div className="mx-auto max-w-5xl">
            <ActiveLesson />
          </div>
        </main>
      </div>
    </LessonNavProvider>
  );
};

export default App;
