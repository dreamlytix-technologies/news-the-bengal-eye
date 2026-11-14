import type { UserRole } from "@/types";

/** Which roles may use which admin area. Admin can do everything. */
export const PERMISSIONS = {
  articles: ["admin", "editor", "author"],
  publish: ["admin", "editor"],
  categories: ["admin", "editor"],
  comments: ["admin", "editor", "moderator"],
  media: ["admin", "editor", "author"],
  subscribers: ["admin", "editor"],
  users: ["admin"],
  settings: ["admin"],
  analytics: ["admin", "editor"],
} as const satisfies Record<string, readonly UserRole[]>;

export type Permission = keyof typeof PERMISSIONS;

export function can(role: UserRole | undefined, permission: Permission): boolean {
  if (!role) return false;
  return (PERMISSIONS[permission] as readonly UserRole[]).includes(role);
}
