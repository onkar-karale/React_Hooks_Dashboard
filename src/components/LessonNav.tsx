import type { ReactNode } from "react";
import { LessonNavContext, type LessonNavValue } from "./lessonNavContext";

export function LessonNavProvider({
  value,
  children,
}: {
  value: LessonNavValue;
  children: ReactNode;
}) {
  return (
    <LessonNavContext.Provider value={value}>
      {children}
    </LessonNavContext.Provider>
  );
}
