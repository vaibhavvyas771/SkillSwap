import { BASE_URL } from "../utils/api";

export default function Landing() {
  const handleGoogleLogin = () => {
    window.location.href = `${BASE_URL}/auth/google`;
  };

  return (
    <div className="landing">
      <div style={{ fontSize: "3.5rem", marginBottom: "0.5rem" }}>🔄</div>
      <h1>Skill<span>Swap</span></h1>
      <p>
        Connect with peers, exchange skills, and grow together.
        Teach what you know. Learn what you don't.
      </p>

      <div style={{ display: "flex", gap: "2rem", margin: "2rem 0", flexWrap: "wrap", justifyContent: "center" }}>
        {[
          { icon: "🤝", title: "Connect", desc: "Find peers with complementary skills" },
          { icon: "💬", title: "Chat", desc: "Real-time messaging with your connections" },
          { icon: "⭐", title: "Rate", desc: "Build credibility through peer ratings" },
        ].map((f) => (
          <div key={f.title} style={{
            background: "rgba(255,255,255,0.1)",
            borderRadius: "10px",
            padding: "1.25rem 1.5rem",
            minWidth: "150px",
            backdropFilter: "blur(4px)",
          }}>
            <div style={{ fontSize: "2rem" }}>{f.icon}</div>
            <div style={{ fontWeight: 700, marginTop: "0.5rem" }}>{f.title}</div>
            <div style={{ fontSize: "0.85rem", opacity: 0.75, marginTop: "0.25rem" }}>{f.desc}</div>
          </div>
        ))}
      </div>

      <button className="google-btn" onClick={handleGoogleLogin}>
        <svg width="20" height="20" viewBox="0 0 48 48">
          <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.2l6.7-6.7C35.8 2.5 30.3 0 24 0 14.8 0 6.9 5.4 2.9 13.3l7.8 6C12.5 13 17.9 9.5 24 9.5z"/>
          <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 6.9-10.1 6.9-17z"/>
          <path fill="#FBBC05" d="M10.7 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.8-6A24 24 0 0 0 0 24c0 3.9.9 7.5 2.5 10.7l8.2-6z"/>
          <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.1 0-11.3-4.1-13.2-9.7l-8.2 6C6.9 42.5 14.9 48 24 48z"/>
        </svg>
        Continue with Google
      </button>
      <p style={{ marginTop: "1rem", fontSize: "0.8rem", opacity: 0.5 }}>
        Free to use. No password required.
      </p>
    </div>
  );
}
