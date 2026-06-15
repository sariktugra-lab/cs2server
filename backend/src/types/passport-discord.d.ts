/**
 * Minimal type declarations for `passport-discord` (no official @types package).
 * Covers the surface we use in DiscordStrategy.
 */
declare module 'passport-discord' {
  import { Strategy as PassportStrategy } from 'passport';

  export interface Profile {
    id: string;
    username: string;
    discriminator?: string;
    global_name?: string | null;
    avatar?: string | null;
    email?: string | null;
    verified?: boolean;
    guilds?: Array<{ id: string; name: string }>;
    accessToken?: string;
    refreshToken?: string;
    provider: string;
    [key: string]: unknown;
  }

  export interface StrategyOptions {
    clientID: string;
    clientSecret: string;
    callbackURL: string;
    scope?: string[] | string;
    authorizationURL?: string;
    tokenURL?: string;
    passReqToCallback?: false;
  }

  export type VerifyCallback = (
    err?: Error | null,
    user?: Express.User | false,
    info?: unknown,
  ) => void;

  export type VerifyFunction = (
    accessToken: string,
    refreshToken: string,
    profile: Profile,
    done: VerifyCallback,
  ) => void | Promise<void>;

  export class Strategy extends PassportStrategy {
    constructor(options: StrategyOptions, verify: VerifyFunction);
    name: string;
  }
}
