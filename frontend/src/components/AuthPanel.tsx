import { useState } from "react";
import type { FormEvent } from "react";

type Mode = "login" | "signup";

type Props = {
  onAuthSuccess: (username: string) => void;
};

type ApiResponse = {
  success: boolean;
  message?: string;
  username?: string;
};

export default function AuthPanel({ onAuthSuccess }: Props) {
  const [mode, setMode] = useState<Mode>("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const response = await fetch(`/api/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data: ApiResponse = await response.json();

      if (data.success && data.username) {
        onAuthSuccess(data.username);
        return;
      }

      setMessage(data.message || "Authentication failed.");
    } catch {
      setMessage("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="auth-wrap glass-card reveal">
      <div className="brand">
        <p className="eyebrow">Budget Tracker</p>
        <h1>Track smarter. Spend with intention.</h1>
        <p className="subtle">
          Sign in to your budget workspace or create a new account to get started.
        </p>
      </div>

      <div className="tabs">
        <button
          className={mode === "login" ? "active" : ""}
          type="button"
          onClick={() => setMode("login")}
          disabled={busy}
        >
          Login
        </button>
        <button
          className={mode === "signup" ? "active" : ""}
          type="button"
          onClick={() => setMode("signup")}
          disabled={busy}
        >
          Signup
        </button>
      </div>

      <form className="form-grid" onSubmit={submit}>
        <label>
          Username
          <input
            required
            minLength={3}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="alex_budget"
          />
        </label>

        <label>
          Password
          <input
            required
            type="password"
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min 6 characters"
          />
        </label>

        <button className="primary-btn" type="submit" disabled={busy}>
          {busy ? "Please wait..." : mode === "login" ? "Enter Dashboard" : "Create Account"}
        </button>

        {message && <p className="form-message">{message}</p>}
      </form>
    </section>
  );
}
