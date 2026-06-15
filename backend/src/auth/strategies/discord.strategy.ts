import { Inject, Injectable } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Profile, Strategy } from 'passport-discord';
import authConfig from '../auth.config';
import { DiscordProfileInput } from '../auth.service';

/**
 * Discord OAuth2 strategy ('discord'). Requests identify + email scopes and
 * returns a normalized profile for AuthService.loginWithDiscord.
 */
@Injectable()
export class DiscordStrategy extends PassportStrategy(Strategy, 'discord') {
  constructor(
    @Inject(authConfig.KEY) config: ConfigType<typeof authConfig>,
  ) {
    super({
      clientID: config.discord.clientId || 'missing-client-id',
      clientSecret: config.discord.clientSecret || 'missing-client-secret',
      callbackURL: config.discord.redirectUri,
      scope: ['identify', 'email'],
    });
  }

  validate(
    accessToken: string,
    refreshToken: string,
    profile: Profile,
  ): DiscordProfileInput {
    const avatarUrl = profile.avatar
      ? `https://cdn.discordapp.com/avatars/${profile.id}/${profile.avatar}.png`
      : undefined;
    return {
      discordId: profile.id,
      username: profile.username,
      globalName: profile.global_name ?? undefined,
      avatarUrl,
      email: profile.email ?? undefined,
      accessToken,
      refreshToken,
    };
  }
}
