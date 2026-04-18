import type { Scope } from "../types";
import { SCOPE_LABELS } from "../types";

export default function ScopeTabs({
  value,
  onChange,
}: {
  value: Scope;
  onChange: (s: Scope) => void;
}) {
  const items: Scope[] = ["world", "israel", "pa"];
  return (
    <div className="inline-flex rounded-md border hairline bg-base-900/60 p-1">
      {items.map((s) => (
        <button
          key={s}
          onClick={() => onChange(s)}
          className={`px-3 py-1 rounded text-[11px] uppercase tracking-[0.18em] transition font-mono ${
            value === s ? "bg-accent/15 text-accent" : "text-ink-muted hover:text-ink"
          }`}
        >
          {SCOPE_LABELS[s]}
        </button>
      ))}
    </div>
  );
}
