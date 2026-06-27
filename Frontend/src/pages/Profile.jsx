import { useState, useRef } from "react";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    bio: user?.bio || "",
    skills: user?.skills?.join(", ") || "",
    wantsToLearn: user?.wantsToLearn?.join(", ") || "",
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef();

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put("/api/users/profile", form);
      await refreshUser();
      setEditing(false);
      toast.success("Profile updated!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("avatar", file);
    try {
      await api.post("/api/users/avatar", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await refreshUser();
      toast.success("Profile picture updated!");
    } catch (err) {
      toast.error("Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  if (!user) return <div className="loader"><div className="spinner" /></div>;

  return (
    <div className="page" style={{ maxWidth: 700 }}>
      <h1 className="page-title">My Profile</h1>

      <div className="ss-card" style={{ marginBottom: "1rem" }}>
        <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
          <div style={{ position: "relative" }}>
            <img
              src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=1B3A5C&color=fff&size=96`}
              className="avatar-lg"
              alt={user.name}
            />
            <button
              onClick={() => fileRef.current.click()}
              style={{
                position: "absolute", bottom: 0, right: 0,
                background: "#1B3A5C", color: "#fff",
                border: "2px solid #fff", borderRadius: "50%",
                width: 26, height: 26, fontSize: "0.75rem", cursor: "pointer",
              }}
              title="Change photo"
            >{uploading ? "⏳" : "📷"}</button>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleAvatarChange} />
          </div>

          <div style={{ flex: 1 }}>
            {editing ? (
              <>
                <label className="ss-label">Name</label>
                <input className="ss-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <label className="ss-label">Bio</label>
                <textarea className="ss-input" rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} style={{ resize: "none" }} />
                <label className="ss-label">Skills I can teach (comma separated)</label>
                <input className="ss-input" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="React, Node.js, DSA" />
                <label className="ss-label">Skills I want to learn (comma separated)</label>
                <input className="ss-input" value={form.wantsToLearn} onChange={(e) => setForm({ ...form, wantsToLearn: e.target.value })} placeholder="Python, Machine Learning" />
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button className="btn-navy" onClick={handleSave} disabled={saving}>{saving ? "Saving..." : "Save"}</button>
                  <button className="btn-outline" onClick={() => setEditing(false)}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "#1B3A5C" }}>{user.name}</div>
                <div style={{ color: "#888", fontSize: "0.85rem" }}>{user.email}</div>
                <div style={{ color: "#F0B429", marginTop: "0.25rem" }}>
                  {"★".repeat(Math.round(user.averageRating || 0))}
                  {"☆".repeat(5 - Math.round(user.averageRating || 0))}
                  <span style={{ color: "#888", fontSize: "0.8rem", marginLeft: 4 }}>({user.totalRatings || 0} ratings)</span>
                </div>
                {user.bio && <p style={{ marginTop: "0.5rem", color: "#444", fontSize: "0.9rem" }}>{user.bio}</p>}
                <button className="btn-outline" style={{ marginTop: "0.75rem" }} onClick={() => { setForm({ name: user.name, bio: user.bio || "", skills: user.skills?.join(", ") || "", wantsToLearn: user.wantsToLearn?.join(", ") || "" }); setEditing(true); }}>
                  ✏️ Edit Profile
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {!editing && (
        <>
          <div className="ss-card" style={{ marginBottom: "1rem" }}>
            <div style={{ fontWeight: 600, color: "#1B3A5C", marginBottom: "0.5rem" }}>Skills I Teach</div>
            {user.skills?.length > 0
              ? user.skills.map((s) => <span key={s} className="skill-badge">{s}</span>)
              : <span style={{ color: "#aaa", fontSize: "0.85rem" }}>No skills added yet</span>
            }
          </div>
          <div className="ss-card" style={{ marginBottom: "1rem" }}>
            <div style={{ fontWeight: 600, color: "#0F6E56", marginBottom: "0.5rem" }}>Skills I Want to Learn</div>
            {user.wantsToLearn?.length > 0
              ? user.wantsToLearn.map((s) => <span key={s} className="skill-badge learn">{s}</span>)
              : <span style={{ color: "#aaa", fontSize: "0.85rem" }}>No skills added yet</span>
            }
          </div>
          <div className="ss-card">
            <div style={{ fontWeight: 600, color: "#1B3A5C", marginBottom: "0.75rem" }}>
              My Connections ({user.connections?.length || 0})
            </div>
            {user.connections?.length > 0
              ? <div className="grid-2" style={{ gap: "0.5rem" }}>
                  {user.connections.map((c) => (
                    <div key={c._id} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", background: "#F7F6F0", borderRadius: "7px" }}>
                      <img src={c.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(c.name)}&background=1B3A5C&color=fff`} className="avatar-sm" alt={c.name} />
                      <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>{c.name}</div>
                    </div>
                  ))}
                </div>
              : <span style={{ color: "#aaa", fontSize: "0.85rem" }}>No connections yet. Go explore!</span>
            }
          </div>
        </>
      )}
    </div>
  );
}
