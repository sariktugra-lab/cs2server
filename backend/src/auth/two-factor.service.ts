import { Inject, Injectable } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { generateSecret, generateURI, verify } from 'otplib';
import * as QRCode from 'qrcode';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import authConfig from './auth.config';

export interface TwoFactorSetup {
  secret: string; // base32 secret to persist (temporarily) until confirmed
  otpauthUrl: string; // provisioning URI
  qrCodeDataUrl: string; // data: URL for an <img> tag
}

/**
 * TwoFactorService - TOTP (RFC 6238) 2FA infrastructure built on otplib v13.
 * Handles secret generation, QR provisioning, token verification and hashed
 * single-use recovery codes. Storage/enable flow lives in AuthService.
 */
@Injectable()
export class TwoFactorService {
  constructor(
    @Inject(authConfig.KEY)
    private readonly config: ConfigType<typeof authConfig>,
  ) {}

  /** Generates a new secret + QR code for an authenticator app. */
  async generateSetup(accountLabel: string): Promise<TwoFactorSetup> {
    const secret = generateSecret();
    const otpauthUrl = generateURI({
      issuer: this.config.twoFactor.issuer,
      label: accountLabel,
      secret,
    });
    const qrCodeDataUrl = await QRCode.toDataURL(otpauthUrl);
    return { secret, otpauthUrl, qrCodeDataUrl };
  }

  /** Verifies a 6-digit TOTP token against the user's secret (Â±1 step). */
  async verifyToken(token: string, secret: string): Promise<boolean> {
    if (!token || !secret) return false;
    try {
      const result = await verify({
        token: token.trim(),
        secret,
        epochTolerance: 30, // tolerate one 30s step of clock drift
      });
      return result.valid;
    } catch {
      return false;
    }
  }

  /** Generates `count` recovery codes, returning plaintext + bcrypt hashes. */
  async generateRecoveryCodes(
    count = 10,
  ): Promise<{ plain: string[]; hashed: string[] }> {
    const plain = Array.from({ length: count }, () =>
      randomBytes(5).toString('hex').toUpperCase().replace(/(.{5})(.{5})/, '$1-$2'),
    );
    const hashed = await Promise.all(plain.map((code) => bcrypt.hash(code, 10)));
    return { plain, hashed };
  }

  /**
   * Checks a recovery code against the stored hashes.
   * Returns the matched hash (so the caller can consume/remove it) or null.
   */
  async matchRecoveryCode(
    code: string,
    hashedCodes: string[],
  ): Promise<string | null> {
    for (const hash of hashedCodes) {
      if (await bcrypt.compare(code.trim().toUpperCase(), hash)) return hash;
    }
    return null;
  }
}
