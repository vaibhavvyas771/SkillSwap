import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

export default function AuthCallback() {
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get("token");
    if (!token) { navigate("/"); return; }

    localStorage.setItem("token", token);
    api.get("/api/users/profile")
      .then((res) => {
        login(token, res.data.user);
        navigate("/home");
      })
      .catch(() => { navigate("/"); });
  }, []);

  return (
    <div className="loader" style={{ minHeight: "100vh", background: "#1B3A5C" }}>
      <div style={{ textAlign: "center", color: "#fff" }}>
        <div className="spinner" style={{ borderTopColor: "#5DCAA5", margin: "0 auto 1rem" }} />
        <p>Signing you in...</p>
      </div>
    </div>
  );
}
