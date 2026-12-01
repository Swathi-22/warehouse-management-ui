import { useEffect, useState } from "react";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";
import type { Location } from "../types";

export default function Warehouse() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [selected, setSelected] = useState<Location | null>(null);
  const [error, setError] = useState(""); const [notice, setNotice] = useState("");
  const [showLoad, setShowLoad] = useState(false); const [busy, setBusy] = useState(false);
  const { user } = useAuth();
  const canOperate = user?.role === "ADMIN" || user?.role === "TECHNICIAN";
  async function refresh() {
    try { const { data } = await api.get("/warehouse/locations/"); setLocations(data); }
    catch { setError("Unable to load warehouse locations."); }
  }
  useEffect(() => { refresh(); const timer = window.setInterval(refresh, 3000); return () => window.clearInterval(timer); }, []);
  async function loadPallet(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError(""); setNotice("");
    const form = new FormData(e.currentTarget);
    try {
      await api.post("/pallets/load/", {
        pallet_number: form.get("pallet_number"), barcode: form.get("barcode"),
        product_name: form.get("product_name"), quantity: Number(form.get("quantity")),
        destination_code: form.get("destination_code")
      });
      setShowLoad(false); setNotice("Pallet loaded successfully."); await refresh();
    } catch (err: any) { setError(err.response?.data?.detail || JSON.stringify(err.response?.data || "Load failed.")); }
    finally { setBusy(false); }
  }
  async function unload() {
    if (!selected || !window.confirm(`Unload pallet ${selected.pallet?.pallet_number} from ${selected.code}?`)) return;
    setBusy(true); setError(""); setNotice("");
    try { await api.post(`/pallets/unload/${selected.code}/`); setSelected(null); setNotice("Pallet unloaded successfully."); await refresh(); }
    catch (err: any) { setError(err.response?.data?.detail || "Unload failed."); }
    finally { setBusy(false); }
  }
  const orderedLocations = [...locations].sort((a,b) => Number(a.code.slice(1)) - Number(b.code.slice(1)) || a.code.localeCompare(b.code));
  const storage = orderedLocations.filter(x=>x.kind==="STORAGE");
  const occupied = storage.filter(x=>x.occupied).length;
  return <div>
    <div className="page-heading"><div><span className="eyebrow">LIVE FLOOR VIEW</span><h1>Warehouse map</h1><p>Monitor storage occupancy and manage pallet movement.</p></div>{canOperate && <button className="btn btn-primary" onClick={()=>{setError("");setShowLoad(true)}}><i className="bi bi-plus-lg me-2"></i>Load pallet</button>}</div>
    {notice && <div className="alert alert-success">{notice}</div>}{error && <div className="alert alert-danger">{error}</div>}
    <div className="warehouse-summary"><div><span className="summary-label">STORAGE OCCUPANCY</span><strong>{occupied}<small> / 24</small></strong></div><div className="progress flex-grow-1"><div className="progress-bar" style={{width:`${occupied/24*100}%`}}/></div><div className="summary-free">{24-occupied} free locations</div></div>
    <div className="warehouse-layout"><section className="panel floor-panel"><div className="panel-heading"><div><h5>Storage floor</h5><small>5 columns × 5 rows · A1 is the transfer point</small></div><span className="live-indicator"><i></i> LIVE · 3 SEC</span></div><div className="floor-grid">{orderedLocations.map(loc=><button key={loc.code} onClick={()=>setSelected(loc)} className={`location-cell ${loc.kind==="TRANSFER"?"transfer-cell":loc.occupied?"occupied-cell":"free-cell"} ${selected?.code===loc.code?"selected":""}`} aria-label={`${loc.code} ${loc.kind==="TRANSFER"?"transfer point":loc.occupied?"occupied":"free"}`}><strong>{loc.code}</strong><span>{loc.kind==="TRANSFER"?"TRANSFER":loc.occupied?"OCCUPIED":"FREE"}</span>{loc.pallet && <small>{loc.pallet.pallet_number}</small>}</button>)}</div><div className="legend"><span><i className="legend-dot free-dot"></i>Free</span><span><i className="legend-dot occupied-dot"></i>Occupied</span><span><i className="legend-dot transfer-dot"></i>Transfer point</span></div></section>
    <section className="panel detail-panel"><div className="panel-heading"><div><h5>Location details</h5><small>Select a floor position</small></div></div>{selected ? <>{selected.kind==="TRANSFER"?<div className="empty-detail"><i className="bi bi-arrow-left-right"></i><h6>A1 · Transfer point</h6><p>Pallets enter and leave the warehouse through this point. It is not a storage slot.</p></div>:selected.pallet?<div className="pallet-detail"><span className="status-tag status-occupied">OCCUPIED</span><h3>{selected.pallet.pallet_number}</h3><div className="detail-row"><span>Location</span><strong>{selected.code}</strong></div><div className="detail-row"><span>Barcode</span><strong>{selected.pallet.barcode}</strong></div><div className="detail-row"><span>Product</span><strong>{selected.pallet.product_name}</strong></div><div className="detail-row"><span>Quantity</span><strong>{selected.pallet.quantity.toLocaleString()}</strong></div>{canOperate && <button className="btn btn-outline-danger w-100 mt-4" disabled={busy} onClick={unload}><i className="bi bi-box-arrow-up me-2"></i>Unload pallet</button>}</div>:<div className="empty-detail"><i className="bi bi-check-circle"></i><h6>{selected.code} · Available</h6><p>This storage position is free and ready for a pallet.</p></div>}</>:<div className="empty-detail"><i className="bi bi-cursor"></i><h6>No location selected</h6><p>Select any location on the warehouse map to inspect its status.</p></div>}</section></div>
    {showLoad && <div className="modal-backdrop-custom"><div className="modal-card"><div className="d-flex justify-content-between align-items-center mb-3"><div><span className="eyebrow">INBOUND OPERATION</span><h4 className="mb-0">Load a pallet</h4></div><button className="btn-close" onClick={()=>setShowLoad(false)} aria-label="Close"/></div><p className="text-muted small">Enter pallet details and choose an available storage position.</p><form onSubmit={loadPallet}><label className="form-label">Pallet number</label><input name="pallet_number" className="form-control mb-3" placeholder="PAL-005" required/><label className="form-label">Barcode</label><input name="barcode" className="form-control mb-3" placeholder="BC-00005" required/><label className="form-label">Item / product name</label><input name="product_name" className="form-control mb-3" placeholder="Steel Rod" required/><label className="form-label">Quantity</label><input name="quantity" type="number" min="1" className="form-control mb-3" placeholder="100" required/><label className="form-label">Destination location</label><select name="destination_code" className="form-select mb-4" required defaultValue=""><option value="" disabled>Select free location</option>{storage.filter(x=>!x.occupied).map(x=><option key={x.code} value={x.code}>{x.code}</option>)}</select><div className="d-flex gap-2"><button type="button" className="btn btn-light flex-fill" onClick={()=>setShowLoad(false)}>Cancel</button><button className="btn btn-primary flex-fill" disabled={busy}>{busy?"Loading…":"Confirm load"}</button></div></form></div></div>}
  </div>;
}
