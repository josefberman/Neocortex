import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth";

export default function Login() {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();

  async function submit(e: FormEvent) {
    e.preventDefault();
    setErr(null);
    setBusy(true);
    try {
      const me = await login(u.trim(), p);
      if (me.role === "admin") nav("/admin");
      else if (me.topic) nav(`/app/${me.topic}`);
      else nav("/app");
    } catch (e: any) {
      setErr(e?.message || "Login failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen grid place-items-center px-6">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3 mb-10">
          <svg width="36" height="36" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="7" fill="#0B0F17" />
            <path d="M6 22V10l10 12V10l10 12" stroke="#22D3EE" strokeWidth="2" fill="none" strokeLinejoin="round" />
          </svg>
          <div>
            <div className="font-mono text-xl tracking-[0.22em]">NEOCORTEX</div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-ink-dim mt-0.5">
              Strategic intelligence desk
            </div>
          </div>
        </div>

        <form onSubmit={submit} className="panel panel-pad space-y-4 glow-border">
          <div>
            <label className="panel-title">Operator</label>
            <input
              autoFocus
              className="mt-2 w-full rounded-md border border-white/10 bg-base-950/80 px-3 py-2 font-mono text-sm outline-none focus:border-accent/60"
              value={u}
              onChange={(e) => setU(e.target.value)}
              placeholder="username"
            />
          </div>
          <div>
            <label className="panel-title">Key</label>
            <input
              type="password"
              className="mt-2 w-full rounded-md border border-white/10 bg-base-950/80 px-3 py-2 font-mono text-sm outline-none focus:border-accent/60"
              value={p}
              onChange={(e) => setP(e.target.value)}
              placeholder="passphrase"
            />
          </div>
          {err && <div className="text-xs text-red-400 font-mono">{err}</div>}
          <button disabled={busy} className="btn-accent w-full">
            {busy ? "Authenticating…" : "Enter"}
          </button>
        </form>

        <div className="mt-6 text-[10px] text-ink-dim uppercase tracking-[0.3em] text-center">
          5 desks · 3 scopes · live feeds
        </div>
      </div>
    </div>
  );
}
