# React Hooks Dashboard

An interactive learning dashboard for exploring React Hooks. Each lesson includes explanations and hands-on examples, with navigation between topics and progress tracking saved in your browser.

## Lessons

- What are Hooks?
- `useState`
- `useEffect`
- `useContext`
- `useRef`
- `useReducer`
- `useCallback`
- `useMemo`
- Custom Hooks

## Getting started

### Requirements

- Node.js (version supported by the project dependencies)
- npm

### Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Adding a lesson

Create the lesson component under `src/lessons/`, then add its import and an entry to the `lessons` array in `src/lessons/index.ts`. The array order determines the order shown in the navigation.

## Built with

- React and TypeScript
- Vite
- Tailwind CSS
- Lucide React
