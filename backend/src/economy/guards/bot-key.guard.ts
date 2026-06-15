import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import type { Request } from 'express';
import { timingSafeEqual } from 'crypto';
import economyConfig from '../economy.config';

/**
 * Authenticates the Discord bot (or any trusted service) via a shared secret
 * sent in the `x-bot-key` header. Routes using it must also be marked @Public()
 * so the global JwtAuthGuard does not require a user token.
 */
@Injectable()
export class BotKeyGuard implements CanActivate {
  constructor(
    @Inject(economyConfig.KEY)
    private readonly config: ConfigType<typeof economyConfig>,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>();
    const provided = req.header('x-bot-key') ?? '';
    const expected = this.config.botApiKey;

    if (!expected) {
      throw new UnauthorizedException('Bot key not configured');
    }
    if (!this.safeEqual(provided, expected)) {
      throw new UnauthorizedException('Invalid bot key');
    }
    return true;
  }

  /** Constant-time comparison to avoid leaking the key via timing. */
  private safeEqual(a: string, b: string): boolean {
    const bufA = Buffer.from(a);
    const bufB = Buffer.from(b);
    if (bufA.length !== bufB.length) return false;
    return timingSafeEqual(bufA, bufB);
  }
}
