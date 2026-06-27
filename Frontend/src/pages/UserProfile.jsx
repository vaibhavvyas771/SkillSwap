import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";

function RatingModal({ userId, onClose, onSubmit }) {
  const [score, setScore] = useState(0);
  const [hover, setHover] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    if (!score) { toast.error("Select a star rating"); return; }
    setSaving(true);
    try {
      await api.post("/api/ratings", { ratedTo: userId, score, feedback });
      toast.success("Rating submitted!");
      onSubmit();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit rating");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-title">Rate this person</div>
        <div style={{ display: "flex", gap: "0.25rem", marginBottom: "1rem" }}>
          {[1,2,3,4,5].map((n) => (
            <span
              key={n}
              className={`star ${(hover || score) >= n ? "filled" : ""}`}
              onMouseEnter={() => setHover(n)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setScore(n)}
            >★</span>
          ))}
        </div>
        <label className="ss-label">Feedback (optional)</label>
        <textarea
          className="ss-input"
          rows={3}
          style={{ resize: "none" }}
          placeholder="Share your experience..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />
        <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
          <button className="btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn-navy" onClick={handleSubmit} disabled={saving}>{saving ? "Saving..." : "Submit"}</button>
        </div>
      </div>
    </div>
  );
}

export default function UserProfile() {
  const { id } = useParams();
  const { user: me } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRating, setShowRating] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const fetchData = async () => {
    try {
      const [profileRes, ratingsRes] = await Promise.all([
        api.get(`/api/users/${id}`),
        api.get(`/api/ratings/${id}`),
      ]);
      setProfile(profileRes.data.user);
      setRatings(ratingsRes.data.ratings);
      setIsConnected(me?.connections?.some((c) => (c._id || c) === id));
    } catch (err) {
      toast.error("User not found");
      navigate("/home");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [id]);

  if (loading) return <div className="loader"><div className="spinner" /></div>;
  if (!profile) return null;

  return (
    <div className="page" style={{ maxWidth: 700 }}>
      {showRating && (
        <RatingModal userId={id} onClose={() => setShowRating(false)} onSubmit={fetchData} />
      )}

      <div className="ss-card" style={{ marginBottom: "1rem" }}>
        <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
          <img
            src={profile.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=1B3A5C&color=fff&size=96`}
            className="avatar-lg"
            alt={profile.name}
          />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "#1B3A5C" }}>{profile.name}</div>
            <div style={{ color: "#F0B429" }}>
              {"★".repeat(Math.round(profile.averageRating || 0))}
              {"☆".repeat(5 - Math.round(profile.averageRating || 0))}
              <span style={{ color: "#888", fontSize: "0.8rem", marginLeft: 4 }}>({profile.totalRatings || 0} ratings)</span>
            </div>
            {profile.bio && <p style={{ marginTop: "0.5rem", color: "#444", fontSize: "0.9rem" }}>{profile.bio}</p>}

            <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem", flexWrap: "wrap" }}>
              {isConnected && (
                <>
                  <button className="btn-teal" onClick={() => navigate(`/chat/${id}`)}>💬 Chat</button>
                  <button className="btn-outline" onClick={() => setShowRating(true)}>⭐ Rate</button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="ss-card" style={{ marginBottom: "1rem" }}>
        <div style={{ fontWeight: 600, color: "#1B3A5C", marginBottom: "0.5rem" }}>Teaches</div>
        {profile.skills?.length > 0
          ? profile.skills.map((s) => <span key={s} className="skill-badge">{s}</span>)
          : <span style={{ color: "#aaa", fontSize: "0.85rem" }}>No skills listed</span>
        }
      </div>

      <div className="ss-card" style={{ marginBottom: "1rem" }}>
        <div style={{ fontWeight: 600, color: "#0F6E56", marginBottom: "0.5rem" }}>Wants to Learn</div>
        {profile.wantsToLearn?.length > 0
          ? profile.wantsToLearn.map((s) => <span key={s} className="skill-badge learn">{s}</span>)
          : <span style={{ color: "#aaa", fontSize: "0.85rem" }}>Nothing listed</span>
        }
      </div>

      <div className="ss-card">
        <div style={{ fontWeight: 600, color: "#1B3A5C", marginBottom: "0.75rem" }}>
          Reviews ({ratings.length})
        </div>
        {ratings.length === 0 ? (
          <span style={{ color: "#aaa", fontSize: "0.85rem" }}>No reviews yet</span>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {ratings.map((r) => (
              <div key={r._id} style={{ padding: "0.75rem", background: "#F7F6F0", borderRadius: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                  <img src={r.ratedBy.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(r.ratedBy.name)}&background=1B3A5C&color=fff`} className="avatar-sm" alt="" />
                  <span style={{ fontWeight: 600, fontSize: "0.875rem" }}>{r.ratedBy.name}</span>
                  <span style={{ color: "#F0B429" }}>{"★".repeat(r.score)}{"☆".repeat(5 - r.score)}</span>
                </div>
                {r.feedback && <p style={{ fontSize: "0.85rem", color: "#444" }}>{r.feedback}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
