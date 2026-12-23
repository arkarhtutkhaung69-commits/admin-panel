"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Dashboard from "./components/Dashboard";
import Users from "./components/Users";
import Rules from "./components/Rules";
import Health from "./components/Health";
import Flags from "./components/Flags";
import { initialFlags, initialRules, initialUsers } from "./data";
import { Flag, Log, User } from "./types";

const tabs = ["Analytics", "Users and roles", "Rules", "System health", "Feature flags"];

export default function AdminPanel() {
  const [tab, setTab] = useState(tabs[0]);
  const [users, setUsers] = useState(initialUsers);
  const [rules, setRules] = useState(initialRules);
  const [flags, setFlags] = useState(initialFlags);
  const [logs, setLogs] = useState<Log[]>([]);
  const nextId = useRef(0);

  const log = useCallback((type: Log["type"], action: string, user = "You (Admin)") => {
    const entry = { id: ++nextId.current, time: new Date().toLocaleTimeString(), user, action, type };
    setLogs((l) => [entry, ...l].slice(0, 100));
  }, []);

  // simulated activity from other users
  useEffect(() => {
    const t = setInterval(() => log("System", "Reviewed a document", initialUsers[Math.floor(Math.random() * initialUsers.length)].name), 5000);
    return () => clearInterval(t);
  }, [log]);

  const saveUser = (u: User) => {
    setUsers((list) => list.map((x) => (x.id === u.id ? u : x)));
    log("User", `Updated ${u.name} to ${u.role}`);
  };
  const toggleFlag = (f: Flag) => {
    setFlags((list) => list.map((x) => (x.key === f.key ? { ...x, enabled: !x.enabled } : x)));
    log("Flag", `${f.label}: ${f.enabled ? "off" : "on"}`);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 [color-scheme:light] md:flex
      [&_.box]:rounded-lg [&_.box]:border [&_.box]:border-slate-200 [&_.box]:bg-white [&_.box]:p-4
      [&_.field]:rounded [&_.field]:border [&_.field]:border-slate-300 [&_.field]:bg-white [&_.field]:px-3 [&_.field]:py-1.5 [&_.field]:text-sm
      [&_.btn]:rounded [&_.btn]:border [&_.btn]:border-slate-300 [&_.btn]:px-3 [&_.btn]:py-1.5 [&_.btn]:text-sm [&_.btn:disabled]:opacity-40
      [&_.btn-on]:border-teal-700! [&_.btn-on]:bg-teal-700 [&_.btn-on]:text-white">
      <nav className="flex gap-1 overflow-x-auto bg-teal-950 p-3 text-white md:w-56 md:shrink-0 md:flex-col">
        <p className="hidden p-2 text-lg font-semibold md:block">Compliance Admin</p>
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`whitespace-nowrap rounded px-3 py-2 text-left ${tab === t ? "bg-teal-700" : ""}`}>{t}</button>
        ))}
      </nav>
      <main className="min-w-0 flex-1 p-4 md:p-8">
        <h1 className="mb-5 text-2xl font-semibold">{tab}</h1>
        {tab === tabs[0] && <Dashboard rules={rules} />}
        {tab === tabs[1] && <Users users={users} onSave={saveUser} />}
        {tab === tabs[2] && <Rules rules={rules} onChange={(r, action) => { setRules(r); log("Rule", action); }} />}
        {tab === tabs[3] && <Health logs={logs} />}
        {tab === tabs[4] && <Flags flags={flags} onToggle={toggleFlag} />}
      </main>
    </div>
  );
}
