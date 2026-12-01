import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth(); const navigate = useNavigate();
  const [username, setUsername] = useState(""); const [password, setPassword] = useState("");
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault(); setError(""); setBusy(true);
    try { await login(username, password); navigate("/"); }
    catch { setError("Invalid username or password. Please try again."); }
    finally { setBusy(false); }
  }
  return <div className="login-page"><div className="login-art"><div className="login-art-content"><div className="brand brand-large"><i className="bi bi-boxes"></i> WAREHOUSE<span className="brand-light">OS</span></div><h1>Every pallet.<br/>Every position.<br/><em>Under control.</em></h1><p>A clear view of your warehouse operations, from inbound transfer to storage.</p><div className="login-grid-art">{Array.from({length:25},(_,i)=><span key={i} className={i===0?"transfer":i%4===0?"occupied":""}>{String.fromCharCode(65+i%5)}{Math.floor(i/5)+1}</span>)}</div></div></div><div className="login-form-wrap"><form className="login-form" onSubmit={submit}><span className="eyebrow">WELCOME BACK</span><h2>Sign in to your workspace</h2><p className="text-muted mb-4">Enter your account details to continue.</p>{error && <div className="alert alert-danger">{error}</div>}<label className="form-label" htmlFor="login-username">Username</label><input id="login-username" className="form-control form-control-lg mb-3" value={username} onChange={e=>setUsername(e.target.value)} required autoComplete="username" /><label className="form-label" htmlFor="login-password">Password</label><input id="login-password" type="password" className="form-control form-control-lg mb-4" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password"/><button className="btn btn-primary btn-lg w-100" disabled={busy}>{busy?"Signing in…":"Sign in"} <i className="bi bi-arrow-right ms-2"></i></button><small className="text-muted d-block mt-4">Use the demo credentials supplied by your administrator.</small></form></div></div>;
}
