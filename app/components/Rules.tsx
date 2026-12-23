import { useState } from "react";
import { Rule, Severity } from "../types";

const levels: Severity[] = ["Low", "Medium", "High", "Critical"];

export default function Rules({ rules, onChange }: { rules: Rule[]; onChange: (r: Rule[], action: string) => void }) {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [severity, setSeverity] = useState<Severity>("Medium");
  const [error, setError] = useState("");
  const update = (rule: Rule, patch: Partial<Rule>, action: string) =>
    onChange(rules.map((r) => (r.code === rule.code ? { ...r, ...patch } : r)), action);

  const add = () => {
    const c = code.trim().toUpperCase();
    if (!c || !name.trim()) return setError("Enter both a code and a definition.");
    if (rules.some((r) => r.code.toUpperCase() === c)) return setError("That code already exists. Use another one.");
    onChange([...rules, { code: c, name: name.trim(), severity, active: true }], `Added rule ${c}`);
    setCode(""); setName(""); setError("");
  };

  return (
    <div className="space-y-4">
      <div className="box overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b"><th className="p-2">Code</th><th className="p-2">Definition</th><th className="p-2">Severity</th><th className="p-2">Status</th></tr></thead>
          <tbody>
            {rules.map((r) => (
              <tr key={r.code} className="border-b">
                <td className="p-2 font-medium">{r.code}</td>
                <td className="p-2">{r.name}</td>
                <td className="p-2">
                  <select className="field" value={r.severity} onChange={(e) => update(r, { severity: e.target.value as Severity }, `Set ${r.code} severity to ${e.target.value}`)}>
                    {levels.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </td>
                <td className="p-2">
                  <button className={`btn ${r.active ? "btn-on" : ""}`} onClick={() => update(r, { active: !r.active }, `${r.active ? "Disabled" : "Enabled"} ${r.code}`)}>{r.active ? "Active" : "Inactive"}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="box flex flex-wrap gap-2">
        <input className="field" placeholder="Rule code" value={code} onChange={(e) => setCode(e.target.value)} />
        <input className="field grow" placeholder="Rule definition" value={name} onChange={(e) => setName(e.target.value)} />
        <select className="field" value={severity} onChange={(e) => setSeverity(e.target.value as Severity)}>{levels.map((l) => <option key={l}>{l}</option>)}</select>
        <button className="btn btn-on" onClick={add}>Add rule</button>
        {error && <p className="w-full text-sm text-red-700">{error}</p>}
      </div>
    </div>
  );
}
