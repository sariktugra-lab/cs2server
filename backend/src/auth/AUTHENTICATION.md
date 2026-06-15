# Authentication & Authorization Modülü

Production seviyesinde, modüler kimlik doğrulama sistemi. NestJS + Passport + JWT +
Prisma üzerine kuruludur ve mevcut koda dokunmadan (`@Public()` ile health route
korunarak) eklenmiştir.

## Özellikler

| Özellik | Durum | Nerede |
|---|---|---|
| Steam OAuth (OpenID 2.0) | ✅ | `strategies/steam.strategy.ts` |
| Discord OAuth2 | ✅ | `strategies/discord.strategy.ts` |
| JWT (access) | ✅ | `strategies/jwt.strategy.ts`, `token.service.ts` |
| Refresh Token (rotation + reuse detection) | ✅ | `token.service.ts` |
| Session Management (per-device, revoke) | ✅ | `Session` modeli + `token.service.ts` |
| Role Based Authorization | ✅ | `guards/roles.guard.ts` + `@Roles()` |
| Permission System | ✅ | `guards/permissions.guard.ts` + `@RequirePermissions()` |
| Middleware (cookie-parser, CORS) | ✅ | `main.ts` |
| Guards (global JWT/Roles/Permissions) | ✅ | `auth.module.ts` (APP_GUARD) |
| Protected Routes | ✅ | global guard; `@Public()` ile opt-out |
| Login / Register / Logout | ✅ | `auth.controller.ts` |
| Remember Me | ✅ | `LoginDto.rememberMe` → uzun refresh TTL |
| Profile | ✅ | `GET /auth/profile`, `GET /auth/me` |
| Token Refresh | ✅ | `POST /auth/refresh` |
| Admin / Super Admin Authorization | ✅ | `@AdminOnly()`, `@SuperAdminOnly()` |
| 2FA (TOTP) altyapısı | ✅ | `two-factor.service.ts` (otplib + qrcode) |

## Mimari

```
AppModule
 └─ AuthModule
     ├─ Controllers: AuthController
     ├─ Services:    AuthService, TokenService, TwoFactorService
     ├─ Strategies:  JwtStrategy, SteamStrategy, DiscordStrategy
     ├─ Global Guards (APP_GUARD, sırasıyla):
     │     JwtAuthGuard → RolesGuard → PermissionsGuard
     └─ UsersModule (UsersService)
```

- **Access token**: stateless, 15 dk; içinde `roles` + `permissions` taşır.
- **Refresh token**: `Session` tablosunda bcrypt-hash'li saklanır; her yenilemede
  rotate edilir, hash uyuşmazsa (token hırsızlığı) kullanıcının TÜM oturumları iptal edilir.
- **Remember Me**: refresh TTL'i 7g yerine 30g yapar; httpOnly cookie ile taşınır.
- **2FA**: TOTP secret + QR (`/2fa/setup`), kod doğrulayıp aktifleştirme (`/2fa/enable`,
  tek kullanımlık recovery code'lar döner), login sırasında 2FA'lı hesaplar `ticket`
  alıp `/2fa/authenticate` ile tamamlar.

## Yetkilendirme kullanımı

```ts
@Public()                              // auth gerektirmez
@Roles(SystemRole.MODERATOR)           // herhangi biri yeterli
@AdminOnly()                           // ADMIN veya SUPER_ADMIN
@SuperAdminOnly()                      // sadece SUPER_ADMIN
@RequirePermissions('user.ban')        // hepsi gerekli (AND)
@CurrentUser() user / @CurrentUser('id') userId
```
SUPER_ADMIN tüm rol ve permission kontrollerini implicit geçer.

## Endpoint Listesi

> Tümü `/auth` prefix'i altında. 🔓 = public, 🔒 = access token gerekli, 🛡️ = rol gerekli.

| Method | Path | Erişim | Açıklama |
|---|---|---|---|
| POST | `/auth/register` | 🔓 | Yeni local hesap |
| POST | `/auth/login` | 🔓 | Email+şifre (Remember Me + 2FA) |
| POST | `/auth/2fa/authenticate` | 🔓 | 2FA ticket + kod ile login tamamlama |
| POST | `/auth/refresh` | 🔓 | Refresh token rotasyonu |
| POST | `/auth/logout` | 🔒 | Mevcut oturumu kapat |
| POST | `/auth/logout-all` | 🔒 | Tüm cihazlardan çıkış |
| GET | `/auth/me` | 🔒 | Token'daki kullanıcı |
| GET | `/auth/profile` | 🔒 | Profil + bağlı Steam/Discord |
| POST | `/auth/2fa/setup` | 🔒 | TOTP secret + QR üret |
| POST | `/auth/2fa/enable` | 🔒 | 2FA aktifleştir (recovery code döner) |
| POST | `/auth/2fa/disable` | 🔒 | 2FA kapat |
| GET | `/auth/steam` | 🔓 | Steam'e yönlendir |
| GET | `/auth/steam/return` | 🔓 | Steam OpenID callback |
| GET | `/auth/discord` | 🔓 | Discord'a yönlendir |
| GET | `/auth/discord/callback` | 🔓 | Discord OAuth2 callback |
| GET | `/auth/admin/ping` | 🛡️ ADMIN | Admin yetki örneği |
| GET | `/auth/admin/super` | 🛡️ SUPER_ADMIN | Super admin yetki örneği |
| GET | `/` | 🔓 | Mevcut health route (korundu) |

Swagger: `GET /docs`
