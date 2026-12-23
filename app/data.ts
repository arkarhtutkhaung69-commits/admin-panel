import { Flag, Module, Permission, Role, Rule, User } from "./types";

export const modules: Module[] = ["Analytics", "Users", "Rules", "System"];
export const permissions: Permission[] = ["Read", "Write", "Approve", "Admin"];
export const roles: Role[] = ["Admin", "Compliance Officer", "Reviewer", "Viewer"];

export const rolePermissions = (role: Role): Record<Module, Permission[]> => {
  const count = { Admin: 4, "Compliance Officer": 3, Reviewer: 2, Viewer: 1 }[role];
  return Object.fromEntries(modules.map((m) => [m, permissions.slice(0, count)])) as Record<Module, Permission[]>;
};

const names = ["Aung Min", "Su Su", "John Lee", "Mary Chen", "Kyaw Zin", "Emma Wong", "David Park", "Hnin Wai", "Li Na", "Tom Hardy", "Ei Mon", "Sara Kim", "Zaw Htet", "Nina Patel"];
export const initialUsers: User[] = names.map((name, i) => ({
  id: i + 1,
  name,
  email: `${name.toLowerCase().replace(" ", ".")}@example.com`,
  role: roles[i % 4],
  status: i % 7 === 3 ? "Suspended" : i % 5 === 2 ? "Pending" : "Active",
  permissions: rolePermissions(roles[i % 4]),
}));

export const initialRules: Rule[] = [
  { code: "FINRA-2210", name: "Communications with the public", severity: "High", active: true },
  { code: "SEC-17a-4", name: "Records retention", severity: "Critical", active: true },
  { code: "DISC-09", name: "Required disclosures", severity: "Medium", active: true },
];

export const initialFlags: Flag[] = [
  { key: "aiSubstringValidation", label: "Enable AI Substring Validation", enabled: true },
  { key: "presidioPiiMasking", label: "Enable Presidio PII Masking", enabled: true },
  { key: "precedentLookup", label: "Enable Precedent Lookup", enabled: false },
];

// 90 days of mock review data
export const daily = Array.from({ length: 90 }, (_, i) => ({
  day: i + 1,
  reviewed: 40 + ((i * 17) % 35) + Math.floor(i / 3),
  violations: 3 + ((i * 7) % 11),
  minutes: 8 + ((i * 5) % 9),
}));
