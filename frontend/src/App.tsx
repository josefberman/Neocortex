import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Layout from "./components/Layout";

export default function App() {
  const { me, loading, init } = useAuth();

  useEffect(() => {
    init();
  }, [init]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-ink-muted">
        <div className="animate-pulse font-mono text-[11px] uppercase tracking-[0.3em]">
          initializing neocortex
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={me ? <Navigate to="/app" replace /> : <Login />} />
      <Route
        element={
          me ? <Layout /> : <Navigate to="/login" replace state={{ from: location.pathname }} />
        }
      >
        <Route
          path="/app"
          element={
            me?.role === "admin" ? (
              <Navigate to="/admin" replace />
            ) : me?.topic ? (
              <Navigate to={`/app/${me.topic}`} replace />
            ) : (
              <div className="p-10 text-ink-muted">No topic assigned. Contact admin.</div>
            )
          }
        />
        <Route path="/app/:topic" element={<Dashboard />} />
        <Route path="/admin" element={me?.role === "admin" ? <Admin /> : <Navigate to="/app" replace />} />
        <Route path="/" element={<Navigate to="/app" replace />} />
        <Route path="*" element={<Navigate to="/app" replace />} />
      </Route>
    </Routes>
  );
}
