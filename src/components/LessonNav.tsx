import { createContext, useContext, type ReactNode } from "react";

export type LessonLink = { id: string; title: string };

type LessonNavValue = {
  activeId: string;
  lessons: readonly LessonLink[];
  goTo: (id: string) => void;
};

const LessonNavContext = createContext<LessonNavValue | null>(null);

export function LessonNavProvider({
  value,
  children,
}: {
  value: LessonNavValue;
  children: ReactNode;
}) {
  return (
    <LessonNavContext.Provider value={value}>{children}</LessonNavContext.Provider>
  );
}

export function useLessonNav() {
  const value = useContext(LessonNavContext);
  if (!value) {
    throw new Error("Lesson navigation is missing.");
  }
  return value;
}
