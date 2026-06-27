import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";

export default function Connections() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("received");
  const [loading, setLoading] = useState(false);

  const received = user?.pendingRequestsReceived || [];
  const sent = user?.pendingRequestsSent || [];
  const connections = user?.connections || [];

  const handleAccept = async (senderId) => {
    setLoading(true);
    try {
      await api.put("/api/connections/accept", { senderId });
      await refreshUser();
      toast.success("Connection accepted!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    } finally { setLoading(false); }
  };

  const handleReject = async (senderId) => {
    setLoading(true);
    try {
      await api.put("/api/connections/reject", { senderId });
      await refreshUser();
      toast.info("Request rejected");
    } catch (err) {
      toast.error("Failed");
    } finally { setLoading(false); }
  };

  const handleRemove = async (connectionId) => {
    if (!confirm("Remove this connection?")) return;
    try {
      await api.delete(`/api/connections/${connectionId}`);
      await refreshUser();
      toast.info("Connection removed");
    } catch (err) {
      toast.error("Failed");
    }
  };

  const UserRow = ({ u, children }) => (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.75rem", background: "#F7F6F0", borderRadius: "8px", marginBottom: "0.5rem" }}>
      <img
        src={u.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=1B3A5C&color=fff`}
        className="avatar-sm"
        alt={u.name}
        style={{ cursor: "pointer" }}
        onClick={() => navigate(`/users/${u._id}`)}
      />
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: "0.9rem", cursor: "pointer" }} onClick={() => navigate(`/users/${u._id}`)}>{u.name}</div>
        <div>{u.skills?.slice(0, 2).map((s) => <span key={s} className="skill-badge">{s}</span>)}</div>
      </div>
      <div style={{ display: "flex", gap: "0.4rem" }}>{children}</div>
    </div>
  );

  return (
    <div className="page" style={{ maxWidth: 700 }}>
      <h1 className="page-title">Connections</h1>

      <div className="ss-tabs">
        <button className={`ss-tab ${tab === "received" ? "active" : ""}`} onClick={() => setTab("received")}>
          Received {received.length > 0 && <span style={{ background: "#1B3A5C", color: "#fff", borderRadius: "10px", padding: "0 6px", fontSize: "0.75rem", marginLeft: "4px" }}>{received.length}</span>}
        </button>
        <button className={`ss-tab ${tab === "sent" ? "active" : ""}`} onClick={() => setTab("sent")}>Sent ({sent.length})</button>
        <button className={`ss-tab ${tab === "connected" ? "active" : ""}`} onClick={() => setTab("connected")}>Connected ({connections.length})</button>
      </div>

      {tab === "received" && (
        received.length === 0
          ? <div className="empty-state"><div className="empty-state-icon">📬</div><p>No pending requests</p></div>
          : received.map((u) => (
              <UserRow key={u._id} u={u}>
                <button className="btn-teal" onClick={() => handleAccept(u._id)} disabled={loading}>Accept</button>
                <button className="btn-outline" onClick={() => handleReject(u._id)} disabled={loading}>Reject</button>
              </UserRow>
            ))
      )}

      {tab === "sent" && (
        sent.length === 0
          ? <div className="empty-state"><div className="empty-state-icon">📤</div><p>No sent requests</p></div>
          : sent.map((u) => (
              <UserRow key={u._id} u={u}>
                <span style={{ fontSize: "0.8rem", color: "#888" }}>Pending...</span>
              </UserRow>
            ))
      )}

      {tab === "connected" && (
        connections.length === 0
          ? <div className="empty-state"><div className="empty-state-icon">🤝</div><p>No connections yet. Go explore!</p></div>
          : connections.map((u) => (
              <UserRow key={u._id} u={u}>
                <button className="btn-navy" onClick={() => navigate(`/chat/${u._id}`)}>💬 Chat</button>
                <button className="btn-outline" onClick={() => handleRemove(u._id)} style={{ color: "#A32D2D", borderColor: "#A32D2D" }}>Remove</button>
              </UserRow>
            ))
      )}
    </div>
  );
}
