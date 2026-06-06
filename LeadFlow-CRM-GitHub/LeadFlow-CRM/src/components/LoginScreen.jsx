import { useState } from "react";

/**
 * LoginScreen component — simple admin login gate.
 * Credentials: admin / crm123
 * In a real app, this would call a backend auth API.
 */
function LoginScreen({ onLogin }) {
  const [form, setForm] = useState({ user: "", pass: "" });
  const [error, setError] = useState("");

  function handleLogin() {
    if (form.user === "admin" && form.pass === "crm123") {
      setError("");
      onLogin();
    } else {
      setError("Invalid credentials. Try  admin / crm123");
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020817",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#0f172a",
          border: "1px solid #1e293b",
          borderRadius: 20,
          padding: 40,
          width: 360,
          boxShadow: "0 30px 80px #0008",
        }}
      >
        {/* Logo & Title */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>🔐</div>
          <h1
            style={{
              color: "#f1f5f9",
              fontFamily: "'Syne', sans-serif",
              fontSize: 24,
            }}
          >
            Admin Login
          </h1>
          <p style={{ color: "#64748b", fontSize: 13, marginTop: 6 }}>
            LeadFlow CRM — Secure Access
          </p>
        </div>

        {/* Username */}
        <div style={{ marginBottom: 16 }}>
          <input
            type="text"
            placeholder="Username"
            value={form.user}
            onChange={(e) => setForm((f) => ({ ...f, user: e.target.value }))}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            style={inputStyle}
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: 16 }}>
          <input
            type="password"
            placeholder="Password"
            value={form.pass}
            onChange={(e) => setForm((f) => ({ ...f, pass: e.target.value }))}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            style={inputStyle}
          />
        </div>

        {/* Error message */}
        {error && (
          <p style={{ color: "#f87171", fontSize: 12, marginBottom: 12 }}>
            {error}
          </p>
        )}

        {/* Login button */}
        <button onClick={handleLogin} style={loginBtnStyle}>
          Login →
        </button>

        <p style={{ color: "#475569", fontSize: 11, textAlign: "center", marginTop: 16 }}>
          Demo:{" "}
          <strong style={{ color: "#64748b" }}>admin</strong> /{" "}
          <strong style={{ color: "#64748b" }}>crm123</strong>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  background: "#1e293b",
  border: "1px solid #334155",
  borderRadius: 10,
  padding: "12px 16px",
  color: "#f1f5f9",
  fontSize: 14,
  outline: "none",
  boxSizing: "border-box",
};

const loginBtnStyle = {
  width: "100%",
  padding: 14,
  borderRadius: 10,
  border: "none",
  background: "linear-gradient(135deg, #3b82f6, #6366f1)",
  color: "#fff",
  fontSize: 15,
  fontWeight: 700,
  cursor: "pointer",
};

export default LoginScreen;
