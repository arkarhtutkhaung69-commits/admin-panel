export type Status = "Active" | "Pending" | "Suspended";
export type Permission = "Read" | "Write" | "Approve" | "Admin";
export type Module = "Analytics" | "Users" | "Rules" | "System";
export type Role = "Admin" | "Compliance Officer" | "Reviewer" | "Viewer";
export type Severity = "Low" | "Medium" | "High" | "Critical";
export interface User { id: number; name: string; email: string; role: Role; status: Status; permissions: Record<Module, Permission[]>; }
export interface Rule { code: string; name: string; severity: Severity; active: boolean; }
export interface Flag { key: string; label: string; enabled: boolean; }
export interface Log { id: number; time: string; user: string; action: string; type: "User" | "Rule" | "Flag" | "System"; }
