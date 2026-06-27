import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";

function Stars({ rating }) {
  return (
    <span className="rating-display">
      {"★".repeat(Math.round(rating))}{"☆".repeat(5 - Math.round(rating))}
      <span style={{ color: "#888", fontSize: "0.8rem", marginLeft: 4 }}>({rating || 0})</span>
    </span>
  );
}

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [pendingSent, setPendingSent] = useState(new Set());
  const [connected, setConnected] = useState(new Set());

  useEffect(() => {
    if (user) {
      setPendingSent(new Set(user.pendingRequestsSent?.map((u) => u._id || u) || []));
      setConnected(new Set(user.connections?.map((u) => u._id || u) || []));
    }
  }, [user]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const params = {};
        if (search) params.search = search;
        const res = await api.get("/api/users", { params });
        setUsers(res.data.users);
      } catch (err) {
        toast.error("Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    const timeout = setTimeout(fetchUsers, 300);
    return () => clearTimeout(timeout);
  }, [search]);

  const handleConnect = async (targetId) => {
    try {
      await api.post("/api/connections/request", { targetId });
      setPendingSent((prev) => new Set([...prev, targetId]));
      toast.success("Connection request sent!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send request");
    }
  };

  const getActionBtn = (u) => {
    const id = u._id;
    if (connected.has(id))
      return <button className="btn-teal" onClick={() => navigate(`/chat/${id}`)}>💬 Chat</button>;
    if (pendingSent.has(id))
      return <button className="btn-outline" disabled>Pending...</button>;
    return <button className="btn-navy" onClick={() => handleConnect(id)}>+ Connect</button>;
  };

  return (
    <div className="page">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
        <h1 className="page-title" style={{ margin: 0 }}>Explore Skills</h1>
        <input
          className="ss-input"
          style={{ width: 240, margin: 0 }}
          placeholder="🔍 Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="loader"><div className="spinner" /></div>
      ) : users.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <p>No users found. Try a different search.</p>
        </div>
      ) : (
        <div className="grid-3">
          {users.map((u) => (
            <div key={u._id} className="ss-card">
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", marginBottom: "0.75rem" }}>
                <img
                  src={u.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=1B3A5C&color=fff`}
                  className="user-card-avatar"
                  alt={u.name}
                  onClick={() => navigate(`/users/${u._id}`)}
                  style={{ cursor: "pointer" }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    className="user-card-name"
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate(`/users/${u._id}`)}
                  >{u.name}</div>
                  <Stars rating={u.averageRating} />
                  {u.bio && <p style={{ fontSize: "0.8rem", color: "#666", marginTop: "0.25rem" }}>{u.bio.slice(0, 60)}{u.bio.length > 60 ? "..." : ""}</p>}
                </div>
              </div>

              {u.skills?.length > 0 && (
                <div style={{ marginBottom: "0.5rem" }}>
                  <div style={{ fontSize: "0.72rem", color: "#888", fontWeight: 600, marginBottom: 3 }}>TEACHES</div>
                  <div>{u.skills.slice(0, 3).map((s) => <span key={s} className="skill-badge">{s}</span>)}</div>
                </div>
              )}
              {u.wantsToLearn?.length > 0 && (
                <div style={{ marginBottom: "0.75rem" }}>
                  <div style={{ fontSize: "0.72rem", color: "#888", fontWeight: 600, marginBottom: 3 }}>WANTS TO LEARN</div>
                  <div>{u.wantsToLearn.slice(0, 3).map((s) => <span key={s} className="skill-badge learn">{s}</span>)}</div>
                </div>
              )}

              <div style={{ borderTop: "0.5px solid #eee", paddingTop: "0.75rem", display: "flex", justifyContent: "flex-end" }}>
                {getActionBtn(u)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
