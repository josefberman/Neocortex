import { useState } from "react";
import ReactMarkdown from "react-markdown";
import type { ArticleOut } from "../types";

export default function ArticleFeed({ items }: { items: ArticleOut[] }) {
  if (!items.length) {
    return (
      <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-ink-dim py-8 text-center">
        No articles yet — awaiting ingest
      </div>
    );
  }
  return (
    <div className="divide-y divide-white/5">
      {items.map((a) => (
        <Row key={a.id} a={a} />
      ))}
    </div>
  );
}

function Row({ a }: { a: ArticleOut }) {
  const [open, setOpen] = useState(false);
  const importance = Math.round((a.importance || 0) * 100);
  return (
    <div className="py-3">
      <div className="flex items-start gap-3">
        <div className="w-10 pt-0.5">
          <div
            className="font-mono text-[10px] text-accent border border-accent/30 rounded px-1 py-0.5 text-center"
            title="Importance score"
          >
            {importance.toString().padStart(2, "0")}
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <a
            href={a.url}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-ink hover:text-accent line-clamp-2"
          >
            {a.title}
          </a>
          <div className="mt-1 flex items-center gap-2 text-[10px] uppercase tracking-wider text-ink-dim font-mono">
            {a.published_at && <span>{new Date(a.published_at).toLocaleDateString()}</span>}
            {a.source && <span className="text-ink-muted">· {a.source}</span>}
            {a.summary_md && (
              <button
                className="ml-auto text-accent hover:underline"
                onClick={() => setOpen((v) => !v)}
              >
                {open ? "Hide brief" : "Show brief"}
              </button>
            )}
          </div>
          {open && a.summary_md && (
            <div className="mt-2 prose-neo">
              <ReactMarkdown>{a.summary_md}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
