import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../auth";
import { TOPIC_META } from "../types";

export default function Layout() {
  const { me, logout } = useAuth();
  const loc = useLocation();
  const isAdmin = me?.role === "admin";
  const topic = me?.topic;

  return (
    <div className="min-h-screen flex">
      <aside className="w-56 shrink-0 border-r hairline bg-base-950/70 backdrop-blur-md sticky top-0 h-screen">
        <div className="p-5">
          <Wordmark />
        </div>
        <nav className="px-3 space-y-1">
          {isAdmin ? (
            <>
              <SidebarLink to="/admin" label="Admin" active={loc.pathname.startsWith("/admin")} />
              <div className="pt-4 pb-1 px-2 text-[10px] uppercase tracking-[0.2em] text-ink-dim">All desks</div>
              {(Object.keys(TOPIC_META) as Array<keyof typeof TOPIC_META>).map((t) => (
                <SidebarLink key={t} to={`/app/${t}`} label={TOPIC_META[t].label} active={loc.pathname === `/app/${t}`} />
              ))}
            </>
          ) : (
            topic && (
              <SidebarLink
                to={`/app/${topic}`}
                label={TOPIC_META[topic].label}
                active={loc.pathname.startsWith(`/app/${topic}`)}
              />
            )
          )}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t hairline">
          <div className="text-[11px] text-ink-muted">
            <div className="font-mono text-accent">{me?.username}</div>
            <div className="uppercase tracking-wider text-[10px] text-ink-dim">
              {me?.role}
              {me?.topic ? ` · ${me.topic}` : ""}
            </div>
          </div>
          <button className="btn mt-3 w-full" onClick={() => logout()}>
            Sign out
          </button>
        </div>
      </aside>
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
    </div>
  );
}

function SidebarLink({ to, label, active }: { to: string; label: string; active?: boolean }) {
  return (
    <NavLink
      to={to}
      className={`block rounded-md px-3 py-1.5 text-sm transition ${
        active
          ? "bg-accent/10 text-accent border border-accent/30"
          : "text-ink-muted hover:bg-base-800 hover:text-ink border border-transparent"
      }`}
    >
      {label}
    </NavLink>
  );
}

function Wordmark() {
  return (
    <Link to="/" className="flex items-center gap-2 group">
      <svg width="26" height="26" viewBox="0 0 32 32" className="shrink-0">
        <rect width="32" height="32" rx="7" fill="#0B0F17" />
        <path
          d="M6 22V10l10 12V10l10 12"
          stroke="#22D3EE"
          strokeWidth="2"
          fill="none"
          strokeLinejoin="round"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-mono text-[15px] tracking-[0.18em] text-ink group-hover:text-accent transition">
          NEOCORTEX
        </span>
        <span className="text-[9px] uppercase tracking-[0.3em] text-ink-dim mt-1">Intel Desk</span>
      </div>
    </Link>
  );
}
