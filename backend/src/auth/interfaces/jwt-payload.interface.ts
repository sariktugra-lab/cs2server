import { TokenType } from '../auth.constants';

/** Payload encoded in the access JWT. */
export interface AccessTokenPayload {
  sub: string; // user id
  username: string;
  email: string;
  roles: string[]; // role names
  permissions: string[]; // permission keys (e.g. "user.ban")
  type: TokenType.ACCESS;
}

/** Payload encoded in the refresh JWT. `sid` ties it to a Session row. */
export interface RefreshTokenPayload {
  sub: string;
  sid: string; // session id
  type: TokenType.REFRESH;
}

/** Short-lived ticket issued when a login still needs a 2FA code. */
export interface TwoFactorPendingPayload {
  sub: string;
  type: TokenType.TWO_FACTOR_PENDING;
}

/**
 * Shape attached to `request.user` after JwtStrategy validation.
 * Consumed by guards and the @CurrentUser() decorator.
 */
export interface AuthenticatedUser {
  id: string;
  username: string;
  email: string;
  roles: string[];
  permissions: string[];
}
