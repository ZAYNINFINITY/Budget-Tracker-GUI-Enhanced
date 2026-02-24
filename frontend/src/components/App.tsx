import { useEffect, useState } from "react";
import AuthPanel from "./AuthPanel";
import Dashboard from "./Dashboard";

type SessionResponse = {
  loggedIn: boolean;
  username: string | null;
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    fetch("/api/session")
      .then((res) => res.json())
      .then((data: SessionResponse) => {
        if (mounted && data.loggedIn && data.username) {
          setUsername(data.username);
        }
      })
      .catch(() => {
        // Ignore initial session check failures and fall back to auth screen.
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <main className="app-shell loading-screen">
        <div className="pulse-dot" />
        <p>Loading your budget workspace...</p>
      </main>
    );
  }

  return (
    <main className="app-shell">
      {username ? (
        <Dashboard username={username} onLogout={() => setUsername(null)} />
      ) : (
        <AuthPanel onAuthSuccess={setUsername} />
      )}
    </main>
  );
}
