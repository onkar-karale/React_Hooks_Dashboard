import { useEffect, useState } from "react";
import { DemoCard } from "../../components/ui/DemoCard";

const customHookCode = `function useSimulatedFetch(dataType) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setResult({ dataType, data: loadItems(dataType) });
    }, 1200);
    return () => clearTimeout(timer);
  }, [dataType]);

  const loading = result?.dataType !== dataType;
  return { data: loading ? [] : result.data, loading };
}`;

// The Custom Hook (normally in a separate file like hooks/useFetch.ts)
function useSimulatedFetch(dataType: "users" | "posts") {
  const [result, setResult] = useState<{
    dataType: "users" | "posts";
    data: string[];
  } | null>(null);

  useEffect(() => {
    // Simulating a network request delay
    const timer = setTimeout(() => {
      let data: string[];
      if (dataType === "users") {
        data = ["Alex", "Jordan", "Taylor"];
      } else {
        data = [
          "React 19 Released",
          "Understanding Custom Hooks",
          "CSS Variables Guide",
        ];
      }
      setResult({ dataType, data });
    }, 1200);

    return () => clearTimeout(timer);
  }, [dataType]);

  const loading = result?.dataType !== dataType;
  const data = loading ? [] : result.data;

  return { data, loading };
}

export function CustomHookDemo() {
  const [dataType, setDataType] = useState<"users" | "posts">("users");

  // Consuming our custom hook
  const { data, loading } = useSimulatedFetch(dataType);

  return (
    <DemoCard
      code={customHookCode}
      liveLabel={`dataType = "${dataType}"`}
      className="!border-border-subtle !bg-surface-2 !p-6 !pt-[42px]"
    >
      <div className="mb-5 flex gap-3 border-b border-border-subtle pb-5">
        <button
          className={dataType === "users" ? "selected" : ""}
          onClick={() => setDataType("users")}
        >
          Fetch Users
        </button>
        <button
          className={dataType === "posts" ? "selected" : ""}
          onClick={() => setDataType("posts")}
        >
          Fetch Posts
        </button>
      </div>

      <div className="min-h-[140px] rounded-lg border border-border-subtle bg-surface p-5">
        {loading ? (
          <div className="flex flex-col gap-3">
            {[0, 1, 2].map((key) => (
              <div
                key={key}
                className="h-[46px] animate-loading-pulse rounded-md bg-[linear-gradient(90deg,var(--color-bg)_25%,var(--color-surface-2)_50%,var(--color-bg)_75%)] bg-[length:200%_100%]"
              />
            ))}
          </div>
        ) : (
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {data.map((item, index) => (
              <li
                key={index}
                className="rounded-md border border-border-subtle bg-bg px-4 py-3 font-medium text-heading"
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </DemoCard>
  );
}
