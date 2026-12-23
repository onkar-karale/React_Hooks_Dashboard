import { createContext, useContext } from "react";

export type LessonLink = { id: string; title: string };

export type LessonNavValue = {
  activeId: string;
  lessons: readonly LessonLink[];
  goTo: (id: string) => void;
  visited: readonly string[];
  toggleVisited: (id: string) => void;
};

export const LessonNavContext = createContext<LessonNavValue | null>(null);

export function useLessonNav() {
  const value = useContext(LessonNavContext);
  if (!value) {
    throw new Error("Lesson navigation is missing.");
  }
  return value;
}
