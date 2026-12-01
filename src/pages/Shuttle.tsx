import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { Shuttle as ShuttleType } from "../types";
export default function Shuttle() {
  const [items,setItems]=useState<ShuttleType[]>([]);
  const [error,setError]=useState("");
  useEffect(()=>{api.get("/shuttles/").then(r=>setItems(r.data)).catch(()=>setError("Unable to load shuttle status."));},[]);
  return <div><div className="page-heading"><div><span className="eyebrow">MATERIAL HANDLING</span><h1>Shuttle status</h1><p>Live operational information from the shuttle register.</p></div></div>{error&&<div className="alert alert-danger">{error}</div>}<div className="shuttle-grid">{items.map(s=><div className="panel shuttle-card" key={s.id}><div className="d-flex justify-content-between"><div className="shuttle-icon"><i className="bi bi-truck-front"></i></div><span className="status-tag status-free">{s.status}</span></div><span className="eyebrow mt-4">SHUTTLE IDENTIFIER</span><h2>{s.shuttle_id}</h2><div className="battery-head"><span>Battery level</span><strong>{s.battery_percentage}%</strong></div><div className="progress battery-progress"><div className="progress-bar bg-success" style={{width:`${s.battery_percentage}%`}}/></div><small className="text-muted">Last updated: {new Date(s.updated_at).toLocaleString()}</small></div>)}</div>{items.length===0&&!error&&<div className="panel p-4 text-muted">No shuttle record found. Run the backend seed command.</div>}</div>;
}
