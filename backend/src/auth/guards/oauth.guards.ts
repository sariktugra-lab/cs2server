import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/** Triggers the Steam OpenID flow (redirect + callback). */
@Injectable()
export class SteamAuthGuard extends AuthGuard('steam') {}

/** Triggers the Discord OAuth2 flow (redirect + callback). */
@Injectable()
export class DiscordAuthGuard extends AuthGuard('discord') {}
