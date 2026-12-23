import { useState } from "react";
import { daily } from "../data";
import { Rule } from "../types";

export default function Dashboard({ rules }: { rules: Rule[] }) {
  const [range, setRange] = useState(30);
  const [hover, setHover] = useState<number | null>(null);
  const data = daily.slice(-range);
  const sum = (k: "reviewed" | "violations" | "minutes") => data.reduce((t, d) => t + d[k], 0);
  const reviewed = sum("reviewed");
  const violations = sum("violations");
  const max = Math.max(...data.map((d) => d.reviewed));
  // mock split of violations across active rules
  const active = rules.filter((r) => r.active);
  const weights = active.map((_, i) => active.length - i);
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const cards = [
    ["Total Documents Reviewed", reviewed.toLocaleString()],
    ["Compliance Violations Flagged", violations.toLocaleString()],
    ["Pass Rate", `${((1 - violations / reviewed) * 100).toFixed(1)}%`],
    ["Average Review Time", `${(sum("minutes") / data.length).toFixed(1)} min`],
  ];

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {[7, 30, 90].map((n) => (
          <button key={n} onClick={() => { setRange(n); setHover(null); }} className={`btn ${range === n ? "btn-on" : ""}`}>Last {n} days</button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="box"><p className="text-sm text-slate-500">{label}</p><p className="mt-1 text-3xl font-semibold">{value}</p></div>
        ))}
      </div>
      <div className="box">
        <h2 className="font-semibold">Review trend</h2>
        <p className="mb-3 text-sm text-slate-500">
          {hover === null || !data[hover] ? "Hover or tap a bar for details" : `Day ${data[hover].day}: ${data[hover].reviewed} reviewed, ${data[hover].violations} violations`}
        </p>
        <div className="flex h-48 items-end gap-px">
          {data.map((d, i) => (
            <button key={d.day} aria-label={`Day ${d.day}: ${d.reviewed} reviewed`} onMouseEnter={() => setHover(i)} onClick={() => setHover(i)}
              className="flex-1 bg-teal-600 hover:bg-teal-900" style={{ height: `${(d.reviewed / max) * 100}%` }} />
          ))}
        </div>
      </div>
      <div className="box space-y-3">
        <h2 className="font-semibold">Violation distribution by rule</h2>
        {active.length === 0 && <p className="text-sm">No active rules. Turn one on in Rules.</p>}
        {active.map((r, i) => {
          const count = Math.round((violations * weights[i]) / totalWeight);
          return (
            <div key={r.code}>
              <div className="flex justify-between text-sm"><span>{r.code}</span><span>{count}</span></div>
              <div className="h-3 bg-slate-100"><div className="h-3 bg-amber-500" style={{ width: `${(weights[i] / totalWeight) * 100}%` }} /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
