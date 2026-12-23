import { useReducer } from "react";
import { DemoCard } from "../../components/ui/DemoCard";

const reducerCode = `const [score, dispatch] = useReducer(reducer, initialScore);

const reducer = (state, action) => {
  switch (action.type) {
    case "INCREASE":
      return state.map((p) =>
        p.id === action.id ? { ...p, score: p.score + 1 } : p
      );
    case "DECREASE":
      return state.map((p) =>
        p.id === action.id && p.score > 0
          ? { ...p, score: p.score - 1 }
          : p
      );
    default:
      return state;
  }
};`;

const initialScore = [
  { id: 1, score: 0, name: "John" },
  { id: 2, score: 0, name: "Sally" },
];

const reducer = (
  state: typeof initialScore,
  action: { type: string; id: number },
) => {
  switch (action.type) {
    case "INCREASE":
      return state.map((player) =>
        player.id === action.id
          ? { ...player, score: player.score + 1 }
          : player,
      );
    case "DECREASE":
      return state.map((player) =>
        player.id === action.id && player.score > 0
          ? { ...player, score: player.score - 1 }
          : player,
      );
    default:
      return state;
  }
};

export function PlayerScoreDemo() {
  const [score, dispatch] = useReducer(reducer, initialScore);
  const total = score.reduce((sum, p) => sum + p.score, 0);

  return (
    <DemoCard
      code={reducerCode}
      liveLabel={`total = ${total}`}
      className="!border-border-subtle !bg-surface-2 !p-6 !pt-[42px]"
    >
      <div className="flex flex-col gap-4">
        {score.map((player) => (
          <div
            key={player.id}
            className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface px-5 py-3"
          >
            <span className="text-[1.1rem] font-semibold text-heading">
              {player.name}
            </span>
            <div className="flex items-center gap-4">
              <button
                className="!m-0 flex h-9 w-9 items-center justify-center !rounded-full !p-0 text-[1.2rem]"
                onClick={() => dispatch({ type: "DECREASE", id: player.id })}
                disabled={player.score === 0}
              >
                -
              </button>
              <span className="min-w-8 text-center text-2xl font-bold text-accent">
                {player.score}
              </span>
              <button
                className="!m-0 flex h-9 w-9 items-center justify-center !rounded-full !p-0 text-[1.2rem]"
                onClick={() => dispatch({ type: "INCREASE", id: player.id })}
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </DemoCard>
  );
}
