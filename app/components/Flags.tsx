import { Flag } from "../types";

export default function Flags({ flags, onToggle }: { flags: Flag[]; onToggle: (f: Flag) => void }) {
  const config = Object.fromEntries(flags.map((f) => [f.key, f.enabled]));
  return (
    <div className="space-y-4">
      <div className="box">
        {flags.map((f) => (
          <div key={f.key} className="flex items-center justify-between gap-3 border-b py-3">
            <div><p className="font-medium">{f.label}</p><p className={`text-sm ${f.enabled ? "text-green-700" : "text-slate-500"}`}>{f.enabled ? "On" : "Off"}</p></div>
            <button role="switch" aria-checked={f.enabled} aria-label={f.label} onClick={() => onToggle(f)}
              className={`h-7 w-12 shrink-0 rounded-full p-1 ${f.enabled ? "bg-teal-700" : "bg-slate-300"}`}>
              <span className={`block h-5 w-5 rounded-full bg-white transition-transform ${f.enabled ? "translate-x-5" : ""}`} />
            </button>
          </div>
        ))}
      </div>
      <div className="box"><h2 className="font-semibold">Current system configuration</h2><pre className="mt-2 overflow-x-auto text-sm">{JSON.stringify(config, null, 2)}</pre></div>
    </div>
  );
}
