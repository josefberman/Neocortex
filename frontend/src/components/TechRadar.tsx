import type { TechOut } from "../types";

export default function TechRadar({ items }: { items: TechOut[] }) {
  if (!items.length) {
    return (
      <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-ink-dim py-8 text-center">
        No tech signals yet
      </div>
    );
  }
  const maxMentions = Math.max(...items.map((i) => i.mentions), 1);
  const rings: Array<TechOut["maturity"]> = ["emerging", "current", "mature"];
  const grouped = rings.map((m) => ({ maturity: m, items: items.filter((i) => i.maturity === m) }));

  return (
    <div className="space-y-3">
      {grouped.map((g) => (
        <div key={g.maturity}>
          <div className="text-[10px] uppercase tracking-[0.22em] text-ink-dim mb-1.5">
            {g.maturity}
          </div>
          {g.items.length === 0 ? (
            <div className="text-[11px] text-ink-dim/60 font-mono">—</div>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((i) => {
                const intensity = Math.min(1, i.mentions / maxMentions);
                return (
                  <span
                    key={i.name}
                    title={`${i.category} · ${i.mentions} mentions`}
                    className="chip"
                    style={{
                      borderColor: `rgba(34,211,238,${0.15 + 0.5 * intensity})`,
                      color: `rgba(226,232,240,${0.6 + 0.4 * intensity})`,
                      background: `rgba(34,211,238,${0.03 + 0.1 * intensity})`,
                    }}
                  >
                    <span className="font-mono text-[10px] text-ink-dim">
                      {i.category === "algorithm" ? "α" : i.category === "device" ? "δ" : "τ"}
                    </span>
                    {i.name}
                    <span className="font-mono text-[10px] text-ink-dim">{i.mentions}</span>
                  </span>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
