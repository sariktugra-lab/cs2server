import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import type { ConfigType } from '@nestjs/config';
import { Inject } from '@nestjs/common';
import type { Request, Response } from 'express';
import authConfig from './auth.config';
import { AuthService } from './auth.service';
import { IssuedTokens, SessionContext } from './token.service';
import { REFRESH_TOKEN_COOKIE } from './auth.constants';
import { Public } from './decorators/public.decorator';
import { CurrentUser } from './decorators/current-user.decorator';
import { AdminOnly, SuperAdminOnly } from './decorators/roles.decorator';
import { SteamAuthGuard, DiscordAuthGuard } from './guards/oauth.guards';
import type { AuthenticatedUser } from './interfaces/jwt-payload.interface';
import {
  LoginDto,
  RefreshDto,
  RegisterDto,
  TwoFactorAuthenticateDto,
  TwoFactorCodeDto,
} from './dto/auth.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    @Inject(authConfig.KEY)
    private readonly config: ConfigType<typeof authConfig>,
  ) {}

  // ===========================================================================
  // Registration & Login
  // ===========================================================================

  @Public()
  @Post('register')
  @ApiOperation({ summary: 'Register a new local account' })
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login with email + password (supports Remember Me & 2FA)' })
  async login(
    @Body() dto: LoginDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.authService.login(
      dto.email,
      dto.password,
      this.sessionContext(req, dto.rememberMe),
    );
    if (result.twoFactorRequired) {
      return { twoFactorRequired: true, ticket: result.ticket };
    }
    this.setRefreshCookie(res, result.tokens, dto.rememberMe);
    return { user: result.user, ...result.tokens };
  }

  @Public()
  @Post('2fa/authenticate')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Complete login by submitting a 2FA code + ticket' })
  async twoFactorAuthenticate(
    @Body() dto: TwoFactorAuthenticateDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const userId = await this.authService.verifyTwoFactorTicket(dto.ticket);
    const result = await this.authService.loginWithTwoFactor(
      userId,
      dto.code,
      this.sessionContext(req, dto.rememberMe),
    );
    if (result.twoFactorRequired) throw new BadRequestException('2FA required');
    this.setRefreshCookie(res, result.tokens, dto.rememberMe);
    return { user: result.user, ...result.tokens };
  }

  // ===========================================================================
  // Token refresh & logout
  // ===========================================================================

  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Rotate the refresh token and issue a new access token' })
  async refresh(
    @Body() dto: RefreshDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const token = this.extractRefreshToken(req, dto.refreshToken);
    if (!token) throw new BadRequestException('Refresh token missing');
    const tokens = await this.authService.refresh(token);
    this.setRefreshCookie(res, tokens, this.cookieWasRemembered(req));
    return tokens;
  }

  @ApiBearerAuth()
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Logout the current session (revokes the refresh token)' })
  async logout(
    @Body() dto: RefreshDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const token = this.extractRefreshToken(req, dto.refreshToken);
    if (token) await this.authService.logout(token);
    this.clearRefreshCookie(res);
    return { success: true };
  }

  @ApiBearerAuth()
  @Post('logout-all')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Logout from every device (revoke all sessions)' })
  async logoutAll(
    @CurrentUser('id') userId: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    const count = await this.authService.logoutEverywhere(userId);
    this.clearRefreshCookie(res);
    return { success: true, revokedSessions: count };
  }

  // ===========================================================================
  // Profile & sessions
  // ===========================================================================

  @ApiBearerAuth()
  @Get('me')
  @ApiOperation({ summary: 'Current user as encoded in the access token' })
  me(@CurrentUser() user: AuthenticatedUser) {
    return user;
  }

  @ApiBearerAuth()
  @Get('profile')
  @ApiOperation({ summary: 'Full profile incl. linked Steam/Discord accounts' })
  profile(@CurrentUser('id') userId: string) {
    return this.authService.getProfile(userId);
  }

  // ===========================================================================
  // 2FA management
  // ===========================================================================

  @ApiBearerAuth()
  @Post('2fa/setup')
  @ApiOperation({ summary: 'Begin 2FA setup - returns otpauth URL + QR code' })
  @ApiOkResponse({ description: 'QR code data URL and provisioning URI' })
  setupTwoFactor(@CurrentUser('id') userId: string) {
    return this.authService.setupTwoFactor(userId);
  }

  @ApiBearerAuth()
  @Post('2fa/enable')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Enable 2FA after verifying a code - returns recovery codes' })
  enableTwoFactor(
    @CurrentUser('id') userId: string,
    @Body() dto: TwoFactorCodeDto,
  ) {
    return this.authService.enableTwoFactor(userId, dto.code);
  }

  @ApiBearerAuth()
  @Post('2fa/disable')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Disable 2FA (requires a valid code)' })
  async disableTwoFactor(
    @CurrentUser('id') userId: string,
    @Body() dto: TwoFactorCodeDto,
  ) {
    await this.authService.disableTwoFactor(userId, dto.code);
    return { success: true };
  }

  // ===========================================================================
  // Steam OAuth (OpenID)
  // ===========================================================================

  @Public()
  @UseGuards(SteamAuthGuard)
  @Get('steam')
  @ApiOperation({ summary: 'Redirect to Steam for authentication' })
  steamLogin() {
    // Guard handles the redirect.
  }

  @Public()
  @UseGuards(SteamAuthGuard)
  @Get('steam/return')
  @ApiOperation({ summary: 'Steam OpenID callback' })
  async steamReturn(@Req() req: Request, @Res() res: Response) {
    const profile = req.user as Parameters<AuthService['loginWithSteam']>[0];
    const { tokens } = await this.authService.loginWithSteam(
      profile,
      this.sessionContext(req),
    );
    this.redirectWithTokens(res, tokens);
  }

  // ===========================================================================
  // Discord OAuth2
  // ===========================================================================

  @Public()
  @UseGuards(DiscordAuthGuard)
  @Get('discord')
  @ApiOperation({ summary: 'Redirect to Discord for authentication' })
  discordLogin() {
    // Guard handles the redirect.
  }

  @Public()
  @UseGuards(DiscordAuthGuard)
  @Get('discord/callback')
  @ApiOperation({ summary: 'Discord OAuth2 callback' })
  async discordCallback(@Req() req: Request, @Res() res: Response) {
    const profile = req.user as Parameters<AuthService['loginWithDiscord']>[0];
    const { tokens } = await this.authService.loginWithDiscord(
      profile,
      this.sessionContext(req),
    );
    this.redirectWithTokens(res, tokens);
  }

  // ===========================================================================
  // Authorization demo routes (role-based)
  // ===========================================================================

  @ApiBearerAuth()
  @AdminOnly()
  @Get('admin/ping')
  @ApiOperation({ summary: 'Example route requiring ADMIN (or SUPER_ADMIN)' })
  adminPing(@CurrentUser() user: AuthenticatedUser) {
    return { ok: true, scope: 'admin', user: user.username };
  }

  @ApiBearerAuth()
  @SuperAdminOnly()
  @Get('admin/super')
  @ApiOperation({ summary: 'Example route requiring SUPER_ADMIN' })
  superAdminPing(@CurrentUser() user: AuthenticatedUser) {
    return { ok: true, scope: 'super-admin', user: user.username };
  }

  // ===========================================================================
  // Helpers
  // ===========================================================================

  private sessionContext(req: Request, rememberMe?: boolean): SessionContext {
    return {
      rememberMe,
      userAgent: req.headers['user-agent'],
      ipAddress: req.ip ?? req.socket?.remoteAddress ?? undefined,
    };
  }

  private extractRefreshToken(req: Request, fromBody?: string): string | undefined {
    const cookies = (req as Request & { cookies?: Record<string, string> }).cookies;
    return fromBody ?? cookies?.[REFRESH_TOKEN_COOKIE];
  }

  private cookieWasRemembered(req: Request): boolean {
    // Best-effort: presence of a long-lived cookie implies remember-me. The
    // authoritative flag lives on the Session row and drives the new TTL.
    return !!this.extractRefreshToken(req);
  }

  private setRefreshCookie(
    res: Response,
    tokens: IssuedTokens,
    rememberMe?: boolean,
  ): void {
    const maxAge = (rememberMe ? 30 : 7) * 24 * 60 * 60 * 1000;
    res.cookie(REFRESH_TOKEN_COOKIE, tokens.refreshToken, {
      httpOnly: true,
      secure: this.config.cookie.secure,
      sameSite: 'lax',
      domain: this.config.cookie.domain,
      maxAge,
      path: '/',
    });
  }

  private clearRefreshCookie(res: Response): void {
    res.clearCookie(REFRESH_TOKEN_COOKIE, {
      httpOnly: true,
      secure: this.config.cookie.secure,
      sameSite: 'lax',
      domain: this.config.cookie.domain,
      path: '/',
    });
  }

  private redirectWithTokens(res: Response, tokens: IssuedTokens): void {
    this.setRefreshCookie(res, tokens, false);
    const url = new URL('/auth/callback', this.config.frontendUrl);
    url.hash = `accessToken=${encodeURIComponent(tokens.accessToken)}`;
    res.redirect(url.toString());
  }
}
