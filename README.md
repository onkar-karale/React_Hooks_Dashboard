# React Hooks · Field Dispatch

A playful, editorial-style field guide to React Hooks. Explore concise explanations, working examples, and practical exercises in a focused dark interface, then track the concepts you’ve mastered as you go.

## What’s inside

- **Nine guided lessons** covering React Hooks fundamentals, built-in hooks, and custom hooks.
- **Interactive examples** that let you experiment with hook behavior and compare working patterns with common mistakes.
- **Understand, Practice, Remember** sections to move from concepts to hands-on examples and takeaways.
- **Search and category filters** to find lessons by hook name, topic, or category.
- **Progress tracking** with a mastery count and progress bar. Your field notes are saved in this browser using local storage.
- **Responsive navigation** with a collapsible lesson drawer on smaller screens.
- **Lesson utilities** to copy a hook signature, move between lessons, mark mastery, or reset progress.

## The field guide

| Lesson | Category |
| --- | --- |
| What are Hooks? | Foundations |
| `useState` | State & data |
| `useEffect` | Effects |
| `useContext` | Composition |
| `useRef` | References |
| `useReducer` | State & data |
| `useCallback` | Performance |
| `useMemo` | Performance |
| Custom Hooks | Composition |

Use the sidebar search to match a lesson’s title, subtitle, or category. You can also filter by **Foundations**, **State & data**, **Effects**, **Composition**, **References**, or **Performance**. Press **Ctrl+K** (or **⌘K** on macOS) to focus search.

## Get started

### Requirements

- Node.js
- npm

### Install and run locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check the project and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Progress and privacy

Mastery is stored locally in your browser under `react-hooks-mastered`. It is not sent to a server. Select **Reset field notes** in the sidebar to clear your saved mastery progress.

## Adding a lesson

Add the lesson component under `src/lessons/`, then register it in `src/lessons/index.ts`. That file defines the lesson title, subtitle, category, estimated reading time, signature, and sidebar order.

## Built with

- React 19 and TypeScript
- Vite
- Tailwind CSS
- Lucide React
