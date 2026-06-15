import { Inject, Injectable } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-steam';
import authConfig from '../auth.config';
import { SteamProfileInput } from '../auth.service';

interface SteamProfileJson {
  steamid: string;
  personaname?: string;
  profileurl?: string;
  avatarfull?: string;
  loccountrycode?: string;
}

interface SteamProfile {
  id: string;
  displayName?: string;
  photos?: { value: string }[];
  _json?: SteamProfileJson;
}

/**
 * Steam OpenID 2.0 strategy ('steam'). On success, `validate` returns a
 * normalized profile that the controller hands to AuthService.loginWithSteam.
 */
@Injectable()
export class SteamStrategy extends PassportStrategy(Strategy, 'steam') {
  constructor(
    @Inject(authConfig.KEY) config: ConfigType<typeof authConfig>,
  ) {
    super({
      returnURL: config.steam.returnUrl,
      realm: config.steam.realm,
      apiKey: config.steam.apiKey,
    });
  }

  validate(_identifier: string, profile: SteamProfile): SteamProfileInput {
    const json = profile._json;
    return {
      steamId64: profile.id ?? json?.steamid ?? '',
      personaName: profile.displayName ?? json?.personaname,
      profileUrl: json?.profileurl,
      avatarUrl: json?.avatarfull ?? profile.photos?.[2]?.value,
      countryCode: json?.loccountrycode,
    };
  }
}
