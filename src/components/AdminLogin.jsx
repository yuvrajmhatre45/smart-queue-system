import { useState } from "react";
import { loginAdmin } from "../utils/auth";
import "../styles/AuthScreens.css";

export default function AdminLogin({ onLoginSuccess, onBack }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = loginAdmin(username, password);
    if (!result.success) {
      setError(result.error);
      return;
    }
    setError("");
    onLoginSuccess(result.session);
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <h1 className="auth-title">Staff Login</h1>
        <p className="auth-subtitle">Sign in to manage the queue</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <div className="auth-error">{error}</div>}

        <label className="auth-label">Username</label>
        <input
          type="text"
          className="input-field"
          placeholder="e.g. admin"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoFocus
        />

        <label className="auth-label">Password</label>
        <input
          type="password"
          className="input-field"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="btn btn-primary">
          Sign In
        </button>

        <button type="button" className="btn btn-secondary" onClick={onBack}>
          ← Back to Home
        </button>
      </form>

      <div className="auth-hint">
        Demo accounts — <strong>admin / admin123</strong> (Super Admin) or{" "}
        <strong>officer / officer123</strong> (Officer)
      </div>
    </div>
  );
}
