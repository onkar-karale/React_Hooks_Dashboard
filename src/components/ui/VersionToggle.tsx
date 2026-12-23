export type DemoVersion = "working" | "mistake";

export function VersionToggle({
  value,
  onChange,
}: {
  value: DemoVersion;
  onChange: (value: DemoVersion) => void;
}) {
  return (
    <div
      className="mb-3 inline-flex flex-wrap gap-1 rounded-full border border-border-subtle bg-code-bg/45 p-1"
      role="tablist"
      aria-label="Demo version"
    >
      <button
        type="button"
        role="tab"
        aria-selected={value === "working"}
        className={`!m-0 !rounded-full !border-0 ${
          value === "working" ? "selected" : ""
        }`}
        onClick={() => onChange("working")}
      >
        Working version
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={value === "mistake"}
        className={`!m-0 !rounded-full !border-0 ${
          value === "mistake" ? "!border-red-700 !bg-red-700 !text-white" : ""
        }`}
        onClick={() => onChange("mistake")}
      >
        Common mistake
      </button>
    </div>
  );
}
