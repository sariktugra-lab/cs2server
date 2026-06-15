/**
 * Role-Based Access Control for the Gaming Control Center.
 * Roles map to permission keys; modules declare a required permission.
 * Super Admin / Owner implicitly hold every permission.
 */

export type RoleId =
  | "super_admin"
  | "owner"
  | "developer"
  | "community_manager"
  | "tournament_manager"
  | "moderator"
  | "support"
  | "content_editor"
  | "economy_manager"
  | "ai_manager";

export type PermissionKey =
  | "dashboard.view"
  | "analytics.view"
  | "users.manage"
  | "players.manage"
  | "economy.manage"
  | "battlepass.manage"
  | "achievements.manage"
  | "missions.manage"
  | "tournaments.manage"
  | "forum.manage"
  | "news.manage"
  | "academy.manage"
  | "moderation.manage"
  | "ai.manage"
  | "servers.view"
  | "notifications.manage"
  | "files.manage"
  | "support.manage"
  | "logs.view"
  | "settings.manage";

export interface RoleMeta {
  id: RoleId;
  label: string;
  level: number; // hierarchy weight
  accent: string; // tailwind text color
  description: string;
}

export const ROLES: RoleMeta[] = [
  { id: "super_admin", label: "Süper Admin", level: 100, accent: "text-rose-400", description: "Sınırsız platform erişimi" },
  { id: "owner", label: "Sahip", level: 95, accent: "text-amber-400", description: "Platform sahibi, tam yetki" },
  { id: "developer", label: "Geliştirici", level: 80, accent: "text-violet-400", description: "Teknik sistemler, log, AI, ayarlar" },
  { id: "ai_manager", label: "AI Yöneticisi", level: 65, accent: "text-fuchsia-400", description: "AI modelleri, moderasyon ve analiz" },
  { id: "economy_manager", label: "Ekonomi Yöneticisi", level: 58, accent: "text-yellow-400", description: "Coin, market, battle pass, görevler" },
  { id: "community_manager", label: "Topluluk Yöneticisi", level: 60, accent: "text-sky-400", description: "Forum, haber, akademi, bildirim" },
  { id: "tournament_manager", label: "Turnuva Yöneticisi", level: 55, accent: "text-emerald-400", description: "Turnuva, bracket, takım, ödül" },
  { id: "moderator", label: "Moderatör", level: 50, accent: "text-orange-400", description: "Moderasyon, forum, kullanıcı kontrolü" },
  { id: "content_editor", label: "İçerik Editörü", level: 45, accent: "text-cyan-400", description: "Haber, akademi, içerik onayı, medya" },
  { id: "support", label: "Destek", level: 40, accent: "text-teal-400", description: "Destek talepleri ve kullanıcı yardımı" },
];

export const getRole = (id: RoleId): RoleMeta =>
  ROLES.find((r) => r.id === id) ?? ROLES[0];

const ALL: PermissionKey[] = [
  "dashboard.view", "analytics.view", "users.manage", "players.manage",
  "economy.manage", "battlepass.manage", "achievements.manage", "missions.manage",
  "tournaments.manage", "forum.manage", "news.manage", "academy.manage",
  "moderation.manage", "ai.manage", "servers.view", "notifications.manage",
  "files.manage", "support.manage", "logs.view", "settings.manage",
];

/** Permission grants per role (Super Admin & Owner get everything). */
export const ROLE_PERMISSIONS: Record<RoleId, PermissionKey[]> = {
  super_admin: ALL,
  owner: ALL,
  developer: [
    "dashboard.view", "analytics.view", "logs.view", "servers.view",
    "ai.manage", "settings.manage", "files.manage", "moderation.manage",
    "economy.manage", "battlepass.manage", "achievements.manage", "missions.manage",
  ],
  ai_manager: ["dashboard.view", "analytics.view", "ai.manage", "moderation.manage", "logs.view"],
  economy_manager: ["dashboard.view", "analytics.view", "economy.manage", "battlepass.manage", "achievements.manage", "missions.manage"],
  community_manager: ["dashboard.view", "analytics.view", "forum.manage", "news.manage", "academy.manage", "notifications.manage", "moderation.manage"],
  tournament_manager: ["dashboard.view", "analytics.view", "tournaments.manage", "players.manage", "notifications.manage"],
  moderator: ["dashboard.view", "moderation.manage", "forum.manage", "users.manage", "logs.view"],
  content_editor: ["dashboard.view", "news.manage", "academy.manage", "forum.manage", "files.manage"],
  support: ["dashboard.view", "support.manage", "users.manage", "logs.view"],
};

export function hasPermission(role: RoleId, perm: PermissionKey): boolean {
  if (role === "super_admin" || role === "owner") return true;
  return ROLE_PERMISSIONS[role]?.includes(perm) ?? false;
}
