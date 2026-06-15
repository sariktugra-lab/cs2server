import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import authConfig from './auth.config';
import { TokenType } from './auth.constants';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService, UserWithAccess } from '../users/users.service';
import { TokenService, SessionContext, IssuedTokens } from './token.service';
import { TwoFactorService } from './two-factor.service';
import { TwoFactorPendingPayload } from './interfaces/jwt-payload.interface';

export interface SteamProfileInput {
  steamId64: string;
  personaName?: string;
  profileUrl?: string;
  avatarUrl?: string;
  countryCode?: string;
}

export interface DiscordProfileInput {
  discordId: string;
  username: string;
  globalName?: string;
  avatarUrl?: string;
  email?: string;
  accessToken?: string;
  refreshToken?: string;
}

/** Login result: either full tokens, or a 2FA challenge ticket. */
export type LoginResult =
  | { twoFactorRequired: false; user: PublicUser; tokens: IssuedTokens }
  | { twoFactorRequired: true; ticket: string };

export interface PublicUser {
  id: string;
  username: string;
  email: string;
  displayName: string | null;
  avatarUrl: string | null;
  roles: string[];
  permissions: string[];
  twoFactorEnabled: boolean;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly users: UsersService,
    private readonly tokens: TokenService,
    private readonly twoFactor: TwoFactorService,
    private readonly jwt: JwtService,
    @Inject(authConfig.KEY)
    private readonly config: ConfigType<typeof authConfig>,
  ) {}

  // --- Registration / Login --------------------------------------------------

  async register(input: {
    username: string;
    email: string;
    password: string;
    displayName?: string;
  }): Promise<{ user: PublicUser }> {
    const existing = await this.prisma.user.findFirst({
      where: {
        OR: [{ email: input.email.toLowerCase() }, { username: input.username }],
      },
      select: { email: true, username: true },
    });
    if (existing) {
      throw new ConflictException('Email or username already in use');
    }

    const passwordHash = await bcrypt.hash(input.password, 12);
    const user = await this.users.createUser({
      username: input.username,
      email: input.email,
      passwordHash,
      displayName: input.displayName,
      authProvider: 'LOCAL',
      status: 'ACTIVE',
    });
    return { user: this.toPublicUser(user) };
  }

  /** Validates email + password; throws on bad credentials or banned account. */
  async validateCredentials(
    email: string,
    password: string,
  ): Promise<UserWithAccess> {
    const user = await this.users.findByEmail(email);
    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('Invalid credentials');
    this.assertNotBanned(user);
    return user;
  }

  /** Full login flow with optional 2FA gating. */
  async login(
    email: string,
    password: string,
    ctx: SessionContext,
  ): Promise<LoginResult> {
    const user = await this.validateCredentials(email, password);

    if (user.twoFactorEnabled) {
      const ticket = await this.jwt.signAsync(
        { sub: user.id, type: TokenType.TWO_FACTOR_PENDING } as TwoFactorPendingPayload,
        {
          secret: this.config.jwt.twoFactorSecret,
          expiresIn: this.config.jwt.twoFactorExpiresIn,
        } as JwtSignOptions,
      );
      return { twoFactorRequired: true, ticket };
    }

    return this.completeLogin(user, ctx);
  }

  /** Verifies a 2FA-pending ticket and returns the user id it represents. */
  async verifyTwoFactorTicket(ticket: string): Promise<string> {
    try {
      const payload = await this.jwt.verifyAsync<TwoFactorPendingPayload>(ticket, {
        secret: this.config.jwt.twoFactorSecret,
      });
      if (payload.type !== TokenType.TWO_FACTOR_PENDING) {
        throw new UnauthorizedException('Invalid ticket');
      }
      return payload.sub;
    } catch {
      throw new UnauthorizedException('Invalid or expired 2FA ticket');
    }
  }

  /** Second login step: verify a 2FA code (or recovery code) against a ticket. */
  async loginWithTwoFactor(
    userId: string,
    code: string,
    ctx: SessionContext,
  ): Promise<LoginResult> {
    const user = await this.users.findByIdOrThrow(userId);
    if (!user.twoFactorEnabled || !user.twoFactorSecret) {
      throw new BadRequestException('2FA is not enabled for this account');
    }

    const valid = await this.twoFactor.verifyToken(code, user.twoFactorSecret);
    if (!valid) {
      const matched = await this.twoFactor.matchRecoveryCode(
        code,
        user.twoFactorRecoveryCodes,
      );
      if (!matched) throw new UnauthorizedException('Invalid 2FA code');
      // Consume the used recovery code.
      await this.prisma.user.update({
        where: { id: user.id },
        data: {
          twoFactorRecoveryCodes: user.twoFactorRecoveryCodes.filter(
            (c) => c !== matched,
          ),
        },
      });
    }

    return this.completeLogin(user, ctx);
  }

  private async completeLogin(
    user: UserWithAccess,
    ctx: SessionContext,
  ): Promise<LoginResult> {
    const tokens = await this.tokens.issueForUser(user, ctx);
    await this.users.setLastLogin(user.id, ctx.ipAddress);
    return { twoFactorRequired: false, user: this.toPublicUser(user), tokens };
  }

  // --- Token refresh / logout ------------------------------------------------

  refresh(refreshToken: string): Promise<IssuedTokens> {
    return this.tokens.rotate(refreshToken);
  }

  logout(refreshToken: string): Promise<void> {
    return this.tokens.revokeByRefreshToken(refreshToken);
  }

  logoutEverywhere(userId: string): Promise<number> {
    return this.tokens.revokeAllForUser(userId);
  }

  // --- Profile ---------------------------------------------------------------

  async getProfile(userId: string): Promise<PublicUser & {
    steamLinked: boolean;
    discordLinked: boolean;
  }> {
    const user = await this.users.findByIdOrThrow(userId);
    const [steam, discord] = await Promise.all([
      this.prisma.steamAccount.findUnique({ where: { userId }, select: { id: true } }),
      this.prisma.discordAccount.findUnique({ where: { userId }, select: { id: true } }),
    ]);
    return {
      ...this.toPublicUser(user),
      steamLinked: !!steam,
      discordLinked: !!discord,
    };
  }

  // --- 2FA management --------------------------------------------------------

  async setupTwoFactor(userId: string) {
    const user = await this.users.findByIdOrThrow(userId);
    const setup = await this.twoFactor.generateSetup(user.email);
    // Persist the (not-yet-enabled) secret so enable() can verify against it.
    await this.prisma.user.update({
      where: { id: userId },
      data: { twoFactorSecret: setup.secret },
    });
    return { otpauthUrl: setup.otpauthUrl, qrCodeDataUrl: setup.qrCodeDataUrl };
  }

  async enableTwoFactor(userId: string, code: string): Promise<{ recoveryCodes: string[] }> {
    const user = await this.users.findByIdOrThrow(userId);
    if (!user.twoFactorSecret) {
      throw new BadRequestException('Run 2FA setup first');
    }
    const valid = await this.twoFactor.verifyToken(code, user.twoFactorSecret);
    if (!valid) throw new UnauthorizedException('Invalid 2FA code');

    const { plain, hashed } = await this.twoFactor.generateRecoveryCodes();
    await this.prisma.user.update({
      where: { id: userId },
      data: { twoFactorEnabled: true, twoFactorRecoveryCodes: hashed },
    });
    return { recoveryCodes: plain };
  }

  async disableTwoFactor(userId: string, code: string): Promise<void> {
    const user = await this.users.findByIdOrThrow(userId);
    if (!user.twoFactorEnabled || !user.twoFactorSecret) return;
    const valid = await this.twoFactor.verifyToken(code, user.twoFactorSecret);
    if (!valid) throw new UnauthorizedException('Invalid 2FA code');
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        twoFactorEnabled: false,
        twoFactorSecret: null,
        twoFactorRecoveryCodes: [],
      },
    });
  }

  // --- OAuth (Steam / Discord) ----------------------------------------------

  /**
   * Resolves a Steam login to a local user: links to the current account if one
   * exists for the SteamID, otherwise provisions a new user.
   */
  async loginWithSteam(
    profile: SteamProfileInput,
    ctx: SessionContext,
  ): Promise<{ user: PublicUser; tokens: IssuedTokens }> {
    const existing = await this.prisma.steamAccount.findUnique({
      where: { steamId64: profile.steamId64 },
    });

    let userId: string;
    if (existing) {
      userId = existing.userId;
    } else {
      const username = await this.uniqueUsername(
        profile.personaName ?? `steam_${profile.steamId64.slice(-6)}`,
      );
      const created = await this.users.createUser({
        username,
        email: `${profile.steamId64}@steam.local`,
        passwordHash: null,
        displayName: profile.personaName,
        avatarUrl: profile.avatarUrl,
        authProvider: 'STEAM',
        emailVerified: false,
        status: 'ACTIVE',
      });
      userId = created.id;
      await this.prisma.steamAccount.create({
        data: {
          userId,
          steamId64: profile.steamId64,
          personaName: profile.personaName,
          profileUrl: profile.profileUrl,
          countryCode: profile.countryCode,
        },
      });
    }

    return this.finishOauthLogin(userId, ctx);
  }

  /** Resolves a Discord login to a local user (link-or-create). */
  async loginWithDiscord(
    profile: DiscordProfileInput,
    ctx: SessionContext,
  ): Promise<{ user: PublicUser; tokens: IssuedTokens }> {
    const existing = await this.prisma.discordAccount.findUnique({
      where: { discordId: profile.discordId },
    });

    let userId: string;
    if (existing) {
      userId = existing.userId;
    } else {
      const username = await this.uniqueUsername(profile.username);
      const created = await this.users.createUser({
        username,
        email: profile.email?.toLowerCase() ?? `${profile.discordId}@discord.local`,
        passwordHash: null,
        displayName: profile.globalName ?? profile.username,
        avatarUrl: profile.avatarUrl,
        authProvider: 'DISCORD',
        emailVerified: !!profile.email,
        status: 'ACTIVE',
      });
      userId = created.id;
      await this.prisma.discordAccount.create({
        data: {
          userId,
          discordId: profile.discordId,
          username: profile.username,
          globalName: profile.globalName,
          accessToken: profile.accessToken,
          refreshToken: profile.refreshToken,
        },
      });
    }

    return this.finishOauthLogin(userId, ctx);
  }

  private async finishOauthLogin(userId: string, ctx: SessionContext) {
    const user = await this.users.findByIdOrThrow(userId);
    this.assertNotBanned(user);
    const tokens = await this.tokens.issueForUser(user, ctx);
    await this.users.setLastLogin(user.id, ctx.ipAddress);
    return { user: this.toPublicUser(user), tokens };
  }

  // --- Helpers ---------------------------------------------------------------

  private assertNotBanned(user: UserWithAccess): void {
    if (user.status === 'BANNED' || user.status === 'SUSPENDED') {
      throw new UnauthorizedException(`Account is ${user.status.toLowerCase()}`);
    }
  }

  private async uniqueUsername(base: string): Promise<string> {
    const clean = base.replace(/[^a-zA-Z0-9_]/g, '').slice(0, 24) || 'player';
    let candidate = clean;
    let suffix = 0;
    // Loop until a free username is found.
    while (await this.prisma.user.findUnique({ where: { username: candidate } })) {
      suffix += 1;
      candidate = `${clean.slice(0, 24 - String(suffix).length)}${suffix}`;
    }
    return candidate;
  }

  private toPublicUser(user: UserWithAccess): PublicUser {
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      displayName: user.displayName,
      avatarUrl: user.avatarUrl,
      roles: user.roleNames,
      permissions: user.permissionKeys,
      twoFactorEnabled: user.twoFactorEnabled,
    };
  }
}
