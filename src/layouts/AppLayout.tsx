import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function signOut() { logout(); navigate("/login"); }
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><i className="bi bi-boxes"></i><span>WAREHOUSE<span className="brand-light">OS</span></span></div>
      <div className="sidebar-label">WORKSPACE</div>
      <NavLink to="/" end><i className="bi bi-grid-1x2"></i> Warehouse</NavLink>
      {(user?.role === "ADMIN" || user?.role === "AUDITOR") && <NavLink to="/dashboard"><i className="bi bi-bar-chart"></i> Dashboard</NavLink>}
      <NavLink to="/shuttle"><i className="bi bi-truck"></i> Shuttle status</NavLink>
      {user?.role === "ADMIN" && <NavLink to="/users"><i className="bi bi-people"></i> User management</NavLink>}
      <div className="sidebar-bottom">
        <div className="user-chip"><div className="avatar">{user?.username.slice(0,1).toUpperCase()}</div><div><strong>{user?.username}</strong><small>{user?.role}</small></div></div>
        <button className="btn btn-outline-light btn-sm w-100 mt-3" onClick={signOut}><i className="bi bi-box-arrow-left me-2"></i>Sign out</button>
      </div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div><span className="eyebrow">OPERATIONS / WAREHOUSE</span><div className="topbar-title">Warehouse control center</div></div><span className="role-pill">{user?.role}</span></header>
      <div className="page-content"><Outlet /></div>
    </main>
  </div>;
}
