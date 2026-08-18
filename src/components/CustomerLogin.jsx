import { useState } from "react";
import { loginCustomer } from "../utils/auth";
import "../styles/AuthScreens.css";

export default function CustomerLogin({ onLoginSuccess, onBack }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = loginCustomer(name, phone);
    if (!result.success) {
      setError(result.error);
      return;
    }
    setError("");
    onLoginSuccess(result.customer);
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <h1 className="auth-title">Welcome</h1>
        <p className="auth-subtitle">Sign in to get your token &amp; track your queue history</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <div className="auth-error">{error}</div>}

        <label className="auth-label">Full Name</label>
        <input
          type="text"
          className="input-field"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
        />

        <label className="auth-label">Phone Number</label>
        <input
          type="tel"
          className="input-field"
          placeholder="e.g. 9876543210"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button type="submit" className="btn btn-primary">
          Continue
        </button>

        <button type="button" className="btn btn-secondary" onClick={onBack}>
          ← Back to Home
        </button>
      </form>

      <div className="auth-hint">
        We use your phone number to save your queue history for next time — no password needed.
      </div>
    </div>
  );
}
