import { registerAs } from '@nestjs/config';

/**
 * Strongly-typed auth configuration, sourced from environment variables.
 * Registered under the `auth` namespace (inject with ConfigService).
 */
export interface AuthConfig {
  jwt: {
    accessSecret: string;
    accessExpiresIn: string;
    refreshSecret: string;
    refreshExpiresIn: string; // default session lifetime
    refreshRememberExpiresIn: string; // "remember me" lifetime
    twoFactorSecret: string;
    twoFactorExpiresIn: string;
  };
  steam: {
    apiKey: string;
    realm: string;
    returnUrl: string;
  };
  discord: {
    clientId: string;
    clientSecret: string;
    redirectUri: string;
  };
  twoFactor: {
    issuer: string;
  };
  cookie: {
    secure: boolean;
    domain?: string;
  };
  frontendUrl: string;
}

export default registerAs('auth', (): AuthConfig => ({
  jwt: {
    accessSecret: process.env.JWT_SECRET ?? 'dev-secret-change-me',
    accessExpiresIn: process.env.JWT_EXPIRES_IN ?? '15m',
    refreshSecret: process.env.JWT_REFRESH_SECRET ?? 'dev-refresh-secret-change-me',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? '7d',
    refreshRememberExpiresIn: process.env.JWT_REFRESH_REMEMBER_EXPIRES_IN ?? '30d',
    twoFactorSecret:
      process.env.JWT_2FA_SECRET ?? process.env.JWT_SECRET ?? 'dev-2fa-secret-change-me',
    twoFactorExpiresIn: process.env.JWT_2FA_EXPIRES_IN ?? '5m',
  },
  steam: {
    apiKey: process.env.STEAM_API_KEY ?? '',
    realm: process.env.STEAM_REALM ?? 'http://localhost:3000',
    returnUrl: process.env.STEAM_RETURN_URL ?? 'http://localhost:3000/auth/steam/return',
  },
  discord: {
    clientId: process.env.DISCORD_CLIENT_ID ?? '',
    clientSecret: process.env.DISCORD_CLIENT_SECRET ?? '',
    redirectUri:
      process.env.DISCORD_REDIRECT_URI ?? 'http://localhost:3000/auth/discord/callback',
  },
  twoFactor: {
    issuer: process.env.TWO_FACTOR_ISSUER ?? 'CS2 Server Platform',
  },
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    domain: process.env.COOKIE_DOMAIN,
  },
  frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:5173',
}));
