import ReactMarkdown from "react-markdown";

export default function ExecutiveBrief({ md }: { md: string | null }) {
  if (!md) {
    return (
      <div className="panel panel-pad">
        <div className="panel-title">Executive brief</div>
        <div className="mt-3 text-[12px] text-ink-dim font-mono uppercase tracking-wider">
          Awaiting analyst synthesis — set <code>GITHUB_TOKEN</code> and let the cycle run.
        </div>
      </div>
    );
  }
  return (
    <div className="panel panel-pad glow-border">
      <div className="panel-title">Executive brief</div>
      <div className="mt-3 prose-neo">
        <ReactMarkdown>{md}</ReactMarkdown>
      </div>
    </div>
  );
}
