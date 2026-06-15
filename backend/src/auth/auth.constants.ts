/**
 * Shared constants & metadata keys for the auth module.
 */

// Reflector metadata keys
export const IS_PUBLIC_KEY = 'auth:isPublic';
export const ROLES_KEY = 'auth:roles';
export const PERMISSIONS_KEY = 'auth:permissions';
export const ALLOW_2FA_PENDING_KEY = 'auth:allow2faPending';

// Built-in role names (mirrors the seeded roles table)
export enum SystemRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  MODERATOR = 'MODERATOR',
  VIP = 'VIP',
  USER = 'USER',
}

// Cookie name used for the refresh token (httpOnly).
export const REFRESH_TOKEN_COOKIE = 'cs2_refresh_token';

// Token kinds embedded in JWT payloads.
export enum TokenType {
  ACCESS = 'access',
  REFRESH = 'refresh',
  TWO_FACTOR_PENDING = '2fa_pending',
}
