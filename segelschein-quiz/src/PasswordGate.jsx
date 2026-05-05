import React, { useState } from "react";

export default function PasswordGate({ onUnlock }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password.trim()) return;
    setChecking(true);
    setError("");
    try {
      const response = await fetch("/api/verify-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-demo-password": password.trim(),
        },
      });
      if (response.ok) {
        sessionStorage.setItem("demo-password", password.trim());
        onUnlock();
      } else {
        setError("Falsches Passwort. Bitte erneut versuchen.");
      }
    } catch (err) {
      setError("Verbindungsfehler. Bitte später erneut versuchen.");
    } finally {
      setChecking(false);
    }
  };

  const bg = "linear-gradient(160deg, #0a1628 0%, #0f2847 40%, #163a5f 70%, #1a4a6e 100%)";

  return (
    <div style={{
      minHeight: "100vh",
      background: bg,
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      color: "#e8f0f8",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px 16px",
    }}>
      <div style={{ maxWidth: 420, width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 64, marginBottom: 12 }}>⛵</div>
          <h1 style={{
            fontSize: 28,
            fontWeight: 800,
            margin: 0,
            background: "linear-gradient(135deg, #60b0f0, #a0d8ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "-0.5px",
          }}>
            Segelschein FB2
          </h1>
          <p style={{ color: "#7eaacf", fontSize: 14, margin: "8px 0 0" }}>
            Lernquiz · Demo-Vorschau
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{
          padding: 24,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 16,
          backdropFilter: "blur(10px)",
        }}>
          <label style={{
            display: "block",
            fontSize: 13,
            fontWeight: 600,
            color: "#7eaacf",
            marginBottom: 10,
            textTransform: "uppercase",
            letterSpacing: 1,
          }}>
            🔒 Zugangscode
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Code eingeben..."
            autoFocus
            disabled={checking}
            style={{
              width: "100%",
              padding: "12px 14px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 10,
              color: "#fff",
              fontSize: 15,
              outline: "none",
              fontFamily: "inherit",
              boxSizing: "border-box",
            }}
          />
          {error && (
            <p style={{
              color: "#f0a0a0",
              fontSize: 13,
              margin: "10px 0 0",
            }}>{error}</p>
          )}
          <button
            type="submit"
            disabled={checking || !password.trim()}
            style={{
              width: "100%",
              marginTop: 16,
              padding: "14px",
              background: password.trim() && !checking
                ? "linear-gradient(135deg, #2980b9, #3498db)"
                : "rgba(255,255,255,0.08)",
              border: "none",
              borderRadius: 10,
              color: "#fff",
              fontSize: 15,
              fontWeight: 700,
              cursor: checking || !password.trim() ? "default" : "pointer",
              boxShadow: password.trim() && !checking ? "0 4px 20px rgba(41,128,185,0.35)" : "none",
              transition: "all 0.2s",
            }}
          >
            {checking ? "Prüfe..." : "Demo öffnen →"}
          </button>
        </form>

        <p style={{
          textAlign: "center",
          fontSize: 12,
          color: "#5a8ab5",
          marginTop: 24,
          lineHeight: 1.6,
        }}>
          Diese Demo ist passwortgeschützt.<br />
          Den Code erhältst du vom Entwickler.
        </p>
      </div>
    </div>
  );
}
