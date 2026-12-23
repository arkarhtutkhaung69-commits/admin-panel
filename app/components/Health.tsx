import { useEffect, useState } from "react";
import { Log } from "../types";

export default function Health({ logs }: { logs: Log[] }) {
  const [metric, setMetric] = useState({ latency: 120, errors: 0.4 });
  const [type, setType] = useState("All");
  const [query, setQuery] = useState("");
  useEffect(() => {
    const t = setInterval(() => setMetric({ latency: 80 + Math.round(Math.random() * 200), errors: Math.random() * 2 }), 3000);
    return () => clearInterval(t);
  }, []);
  const shown = logs.filter((l) => (type === "All" || l.type === type) && `${l.user} ${l.action}`.toLowerCase().includes(query.toLowerCase()));
  const items = [
    ["API latency", `${metric.latency} ms`, metric.latency < 220],
    ["Database connection", "Connected (mock)", true],
    ["Error rate", `${metric.errors.toFixed(2)}%`, metric.errors < 1.5],
  ] as const;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        {items.map(([label, value, ok]) => (
          <div key={label} className="box">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-2xl font-semibold">{value}</p>
            <p className={`text-sm ${ok ? "text-green-700" : "text-red-700"}`}>{ok ? "Healthy" : "Warning"}</p>
          </div>
        ))}
      </div>
      <div className="box space-y-3">
        <h2 className="font-semibold">Audit log (live)</h2>
        <div className="flex flex-wrap gap-2">
          <select className="field" value={type} onChange={(e) => setType(e.target.value)}>{["All", "User", "Rule", "Flag", "System"].map((t) => <option key={t}>{t}</option>)}</select>
          <input className="field" placeholder="Search actions" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <ul className="max-h-80 overflow-auto text-sm">
          {shown.map((l) => <li key={l.id} className="border-b py-2"><span className="text-slate-500">{l.time}</span> <b>{l.user}</b>: {l.action} ({l.type})</li>)}
        </ul>
        {shown.length === 0 && <p className="text-sm">No log entries match yet.</p>}
      </div>
    </div>
  );
}
