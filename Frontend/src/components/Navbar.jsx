import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate("/"); };

  return (
    <nav className="ss-navbar">
      <Link to="/home" className="ss-brand">Skill<span>Swap</span></Link>
      <div className="ss-nav-links">
        <NavLink to="/home" className={({ isActive }) => "ss-nav-btn" + (isActive ? " active" : "")}>Explore</NavLink>
        <NavLink to="/connections" className={({ isActive }) => "ss-nav-btn" + (isActive ? " active" : "")}>Connections</NavLink>
        <NavLink to="/profile" className={({ isActive }) => "ss-nav-btn" + (isActive ? " active" : "")}>Profile</NavLink>
        {user?.avatar
          ? <img src={user.avatar} alt={user.name} className="ss-nav-avatar" onClick={() => navigate("/profile")} />
          : <span style={{ color: "#fff", fontSize: "0.85rem", opacity: 0.8 }}>{user?.name?.split(" ")[0]}</span>
        }
        <button className="ss-nav-btn" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
