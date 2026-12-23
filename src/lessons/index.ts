import type { ComponentType } from "react";
import HooksIntro from "./HooksIntro";
import UseCallbackLesson from "./useCallbackLesson/UseCallbackLesson";
import UseContextLesson from "./useContextLesson/UseContextLesson";
import CustomHooksLesson from "./useCustomLesson/CustomHooksLesson";
import UseEffectLesson from "./useEffectLesson/UseEffectLesson";
import UseMemoLesson from "./useMemoLesson/UseMemoLesson";
import UseReducerLesson from "./useReducerLesson/UseReducerLesson";
import UseRefLesson from "./useRefLesson/UseRefLesson";
import UseStateLesson from "./useStateLesson/UseStateLesson";

export type LessonAccent = "mint" | "yellow" | "coral" | "violet" | "blue";

export type LessonCategory =
  | "Foundations"
  | "State & data"
  | "Effects"
  | "Composition"
  | "References"
  | "Performance";

// The shape of one entry in the menu
export type Lesson = {
  id: string;
  title: string;
  subtitle: string;
  category: LessonCategory;
  accent: LessonAccent;
  readTime: number;
  signature: string;
  component: ComponentType;
};

export const lessonCategories: readonly ("All" | LessonCategory)[] = [
  "All",
  "Foundations",
  "State & data",
  "Effects",
  "Composition",
  "References",
  "Performance",
];

// The ORDER here is the order of the sidebar. This is the only file you edit to add a lesson.
export const lessons: Lesson[] = [
  {
    id: "intro",
    title: "What are Hooks?",
    subtitle: "Start here",
    category: "Foundations",
    accent: "mint",
    readTime: 4,
    signature: "// React Hooks · What are Hooks?",
    component: HooksIntro,
  },
  {
    id: "use-state",
    title: "useState",
    subtitle: "Memory",
    category: "State & data",
    accent: "yellow",
    readTime: 8,
    signature: 'const [color, setColor] = useState("red");',
    component: UseStateLesson,
  },
  {
    id: "use-effect",
    title: "useEffect",
    subtitle: "Synchronize",
    category: "Effects",
    accent: "coral",
    readTime: 8,
    signature:
      "useEffect(() => { /* do */ return () => { /* undo */ }; }, [deps]);",
    component: UseEffectLesson,
  },
  {
    id: "use-context",
    title: "useContext",
    subtitle: "Broadcast",
    category: "Composition",
    accent: "violet",
    readTime: 7,
    signature: "const user = useContext(UserContext);",
    component: UseContextLesson,
  },
  {
    id: "use-ref",
    title: "useRef",
    subtitle: "Persist",
    category: "References",
    accent: "blue",
    readTime: 8,
    signature: "const count = useRef(0);",
    component: UseRefLesson,
  },
  {
    id: "use-reducer",
    title: "useReducer",
    subtitle: "Orchestrate",
    category: "State & data",
    accent: "yellow",
    readTime: 4,
    signature: "const [state, dispatch] = useReducer(reducer, initialState);",
    component: UseReducerLesson,
  },
  {
    id: "use-callback",
    title: "useCallback",
    subtitle: "Stabilize",
    category: "Performance",
    accent: "mint",
    readTime: 4,
    signature: "const cachedFn = useCallback(() => { /* ... */ }, [deps]);",
    component: UseCallbackLesson,
  },
  {
    id: "use-memo",
    title: "useMemo",
    subtitle: "Cache",
    category: "Performance",
    accent: "violet",
    readTime: 4,
    signature: "const cachedValue = useMemo(() => compute(num), [num]);",
    component: UseMemoLesson,
  },
  {
    id: "custom-hooks",
    title: "Custom Hooks",
    subtitle: "Compose",
    category: "Composition",
    accent: "coral",
    readTime: 4,
    signature: "function useCustomHook(input) { /* ... */ return value; }",
    component: CustomHooksLesson,
  },
];
