import { useState } from "react";
import { modules, permissions, rolePermissions, roles } from "../data";
import { Module, Permission, Role, User } from "../types";

const badge = { Active: "bg-green-100 text-green-800", Pending: "bg-amber-100 text-amber-800", Suspended: "bg-red-100 text-red-800" };
const PAGE = 5;

export default function Users({ users, onSave }: { users: User[]; onSave: (u: User) => void }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState<{ key: "name" | "role" | "status"; asc: boolean }>({ key: "name", asc: true });
  const [page, setPage] = useState(1);
  const [edit, setEdit] = useState<User | null>(null);

  const rows = users
    .filter((u) => (status === "All" || u.status === status) && `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a[sort.key].localeCompare(b[sort.key]) * (sort.asc ? 1 : -1));
  const pages = Math.max(1, Math.ceil(rows.length / PAGE));
  const current = Math.min(page, pages);

  const toggle = (m: Module, p: Permission) => {
    if (!edit) return;
    const has = edit.permissions[m].includes(p);
    setEdit({ ...edit, permissions: { ...edit.permissions, [m]: has ? edit.permissions[m].filter((x) => x !== p) : [...edit.permissions[m], p] } });
  };

  return (
    <div className="box space-y-4">
      <div className="flex flex-wrap gap-2">
        <input className="field" placeholder="Search name, email or role" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
        <select className="field" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          {["All", "Active", "Pending", "Suspended"].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b">
              {(["name", "role", "status"] as const).map((k) => (
                <th key={k} className="p-2 capitalize">
                  <button onClick={() => setSort({ key: k, asc: sort.key === k ? !sort.asc : true })}>{k} {sort.key === k ? (sort.asc ? "↑" : "↓") : "↕"}</button>
                </th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.slice((current - 1) * PAGE, current * PAGE).map((u) => (
              <tr key={u.id} className="border-b">
                <td className="p-2">{u.name}<div className="text-slate-500">{u.email}</div></td>
                <td className="p-2">{u.role}</td>
                <td className="p-2"><span className={`rounded px-2 py-1 ${badge[u.status]}`}>{u.status}</span></td>
                <td className="p-2"><button className="btn" onClick={() => setEdit(u)}>Edit role</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="p-4 text-sm">No users match. Clear the search or status filter.</p>}
      </div>
      <div className="flex items-center gap-3 text-sm">
        <button className="btn" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
        Page {current} of {pages}
        <button className="btn" disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
      </div>

      {edit && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
          <div role="dialog" aria-modal="true" className="box max-h-full w-full max-w-lg space-y-4 overflow-auto">
            <h2 className="text-lg font-semibold">Role and permissions: {edit.name}</h2>
            <select className="field w-full" value={edit.role}
              onChange={(e) => { const role = e.target.value as Role; setEdit({ ...edit, role, permissions: rolePermissions(role) }); }}>
              {roles.map((r) => <option key={r}>{r}</option>)}
            </select>
            {modules.map((m) => (
              <fieldset key={m} className="flex flex-wrap gap-3 text-sm">
                <legend className="font-medium">{m}</legend>
                {permissions.map((p) => (
                  <label key={p} className="flex gap-1"><input type="checkbox" checked={edit.permissions[m].includes(p)} onChange={() => toggle(m, p)} />{p}</label>
                ))}
              </fieldset>
            ))}
            <div className="flex justify-end gap-2">
              <button className="btn" onClick={() => setEdit(null)}>Cancel</button>
              <button className="btn btn-on" onClick={() => { onSave(edit); setEdit(null); }}>Save changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
