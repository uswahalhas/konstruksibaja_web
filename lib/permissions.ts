// Matriks hak akses ala WordPress. Satu sumber kebenaran untuk UI & API.
export type Role = "ADMINISTRATOR" | "EDITOR" | "PENULIS" | "SUBSCRIBER";

export type Permission =
  | "users.manage"
  | "settings.manage"
  | "pages.edit"
  | "content.manage" // layanan, project, klien, testimoni
  | "posts.manageAll"
  | "posts.writeOwn"
  | "profile.edit"
  | "dashboard.view";

const PERMISSIONS: Record<Role, Permission[]> = {
  ADMINISTRATOR: ["users.manage", "settings.manage", "pages.edit", "content.manage", "posts.manageAll", "posts.writeOwn", "profile.edit", "dashboard.view"],
  EDITOR: ["pages.edit", "content.manage", "posts.manageAll", "posts.writeOwn", "profile.edit", "dashboard.view"],
  PENULIS: ["posts.writeOwn", "profile.edit", "dashboard.view"],
  SUBSCRIBER: ["profile.edit", "dashboard.view"],
};

export function can(role: Role | undefined | null, permission: Permission): boolean {
  if (!role) return false;
  return PERMISSIONS[role].includes(permission);
}
