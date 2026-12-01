export default function StatCard({ label, value, hint, icon, tone = "blue" }: { label: string; value: string | number; hint: string; icon: string; tone?: string }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><i className={`bi ${icon}`}></i></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-hint">{hint}</div></div>;
}
