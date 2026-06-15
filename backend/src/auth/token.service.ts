import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { Inject } from '@nestjs/common';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import authConfig from './auth.config';
import { TokenType } from './auth.constants';
import { PrismaService } from '../prisma/prisma.service';
import { UserWithAccess } from '../users/users.service';
import {
  AccessTokenPayload,
  RefreshTokenPayload,
} from './interfaces/jwt-payload.interface';

export interface IssuedTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number; // access token TTL in seconds
}

export interface SessionContext {
  rememberMe?: boolean;
  userAgent?: string;
  ipAddress?: string;
}

/**
 * TokenService - single source of truth for JWT issuance and session lifecycle.
 *
 * Access tokens are stateless (carry roles + permissions). Refresh tokens are
 * stateful: each maps to a Session row storing the bcrypt-hashed token, enabling
 * rotation, reuse detection and per-device revocation (session management).
 */
@Injectable()
export class TokenService {
  constructor(
    private readonly jwt: JwtService,
    private readonly prisma: PrismaService,
    @Inject(authConfig.KEY)
    private readonly config: ConfigType<typeof authConfig>,
  ) {}

  // --- Public API ------------------------------------------------------------

  /** Issues a fresh access+refresh pair and creates a new session row. */
  async issueForUser(
    user: UserWithAccess,
    ctx: SessionContext = {},
  ): Promise<IssuedTokens> {
    const ttlMs = this.refreshTtlMs(ctx.rememberMe);
    const session = await this.prisma.session.create({
      data: {
        userId: user.id,
        refreshTokenHash: '', // filled after we know the session id
        rememberMe: ctx.rememberMe ?? false,
        userAgent: ctx.userAgent?.slice(0, 512),
        ipAddress: ctx.ipAddress,
        expiresAt: new Date(Date.now() + ttlMs),
      },
    });

    return this.signPair(user, session.id, ctx.rememberMe ?? false);
  }

  /**
   * Rotates a refresh token: validates the JWT + session, detects reuse,
   * then issues a new pair bound to the same session.
   */
  async rotate(refreshToken: string): Promise<IssuedTokens> {
    const payload = await this.verifyRefresh(refreshToken);
    const session = await this.prisma.session.findUnique({
      where: { id: payload.sid },
    });

    if (!session || session.revokedAt || session.expiresAt < new Date()) {
      throw new UnauthorizedException('Session expired or revoked');
    }

    const matches = await bcrypt.compare(refreshToken, session.refreshTokenHash);
    if (!matches) {
      // Token reuse / theft: nuke every session for this user.
      await this.revokeAllForUser(session.userId);
      throw new UnauthorizedException('Refresh token reuse detected');
    }

    const user = await this.loadUserWithAccess(session.userId);
    return this.signPair(user, session.id, session.rememberMe);
  }

  /** Revokes a single session by its refresh token (logout). */
  async revokeByRefreshToken(refreshToken: string): Promise<void> {
    try {
      const payload = await this.verifyRefresh(refreshToken);
      await this.prisma.session.updateMany({
        where: { id: payload.sid, revokedAt: null },
        data: { revokedAt: new Date() },
      });
    } catch {
      // Already invalid - nothing to revoke.
    }
  }

  /** Revokes every active session for a user (logout everywhere). */
  async revokeAllForUser(userId: string): Promise<number> {
    const { count } = await this.prisma.session.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return count;
  }

  /** Lists active sessions for a user (for a "devices" screen). */
  listActiveSessions(userId: string) {
    return this.prisma.session.findMany({
      where: { userId, revokedAt: null, expiresAt: { gt: new Date() } },
      orderBy: { lastUsedAt: 'desc' },
      select: {
        id: true,
        userAgent: true,
        ipAddress: true,
        rememberMe: true,
        lastUsedAt: true,
        createdAt: true,
        expiresAt: true,
      },
    });
  }

  // --- Internals -------------------------------------------------------------

  private async signPair(
    user: UserWithAccess,
    sessionId: string,
    rememberMe: boolean,
  ): Promise<IssuedTokens> {
    const accessPayload: AccessTokenPayload = {
      sub: user.id,
      username: user.username,
      email: user.email,
      roles: user.roleNames,
      permissions: user.permissionKeys,
      type: TokenType.ACCESS,
    };
    const refreshPayload: RefreshTokenPayload = {
      sub: user.id,
      sid: sessionId,
      type: TokenType.REFRESH,
    };

    const accessToken = await this.jwt.signAsync(accessPayload, {
      secret: this.config.jwt.accessSecret,
      expiresIn: this.config.jwt.accessExpiresIn,
    } as JwtSignOptions);
    const refreshToken = await this.jwt.signAsync(refreshPayload, {
      secret: this.config.jwt.refreshSecret,
      expiresIn: rememberMe
        ? this.config.jwt.refreshRememberExpiresIn
        : this.config.jwt.refreshExpiresIn,
    } as JwtSignOptions);

    // Persist the (rotated) refresh hash + bump last used.
    const refreshTokenHash = await bcrypt.hash(refreshToken, 10);
    await this.prisma.session.update({
      where: { id: sessionId },
      data: { refreshTokenHash, lastUsedAt: new Date() },
    });

    return {
      accessToken,
      refreshToken,
      expiresIn: this.accessTtlSeconds(),
    };
  }

  private async verifyRefresh(token: string): Promise<RefreshTokenPayload> {
    try {
      const payload = await this.jwt.verifyAsync<RefreshTokenPayload>(token, {
        secret: this.config.jwt.refreshSecret,
      });
      if (payload.type !== TokenType.REFRESH) {
        throw new UnauthorizedException('Invalid token type');
      }
      return payload;
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private async loadUserWithAccess(userId: string): Promise<UserWithAccess> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        roles: {
          include: {
            role: { include: { permissions: { include: { permission: true } } } },
          },
        },
      },
    });
    if (!user) throw new UnauthorizedException('User no longer exists');
    const roleNames = user.roles.map((r) => r.role.name);
    const permissionKeys = [
      ...new Set(
        user.roles.flatMap((r) => r.role.permissions.map((p) => p.permission.key)),
      ),
    ];
    return Object.assign(user, { roleNames, permissionKeys });
  }

  private refreshTtlMs(rememberMe?: boolean): number {
    return this.durationToMs(
      rememberMe
        ? this.config.jwt.refreshRememberExpiresIn
        : this.config.jwt.refreshExpiresIn,
    );
  }

  private accessTtlSeconds(): number {
    return Math.floor(this.durationToMs(this.config.jwt.accessExpiresIn) / 1000);
  }

  /** Parses durations like "15m", "7d", "30s", "12h" into milliseconds. */
  private durationToMs(value: string): number {
    const match = /^(\d+)([smhd])$/.exec(value.trim());
    if (!match) return Number(value) || 0;
    const n = Number(match[1]);
    const unit = match[2];
    const factor = { s: 1000, m: 60_000, h: 3_600_000, d: 86_400_000 }[unit]!;
    return n * factor;
  }
}
