import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'noscope_ninja', minLength: 3, maxLength: 32 })
  @IsString()
  @Length(3, 32)
  @Matches(/^[a-zA-Z0-9_]+$/, {
    message: 'username may only contain letters, numbers and underscores',
  })
  username!: string;

  @ApiProperty({ example: 'player@cs2server.gg' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'StrongPass123!', minLength: 8, maxLength: 72 })
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password!: string;

  @ApiPropertyOptional({ example: 'NoScope Ninja' })
  @IsOptional()
  @IsString()
  @MaxLength(64)
  displayName?: string;
}

export class LoginDto {
  @ApiProperty({ example: 'player@cs2server.gg' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'StrongPass123!' })
  @IsString()
  @IsNotEmpty()
  password!: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Extends refresh token lifetime (Remember Me)',
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  rememberMe?: boolean;
}

export class RefreshDto {
  @ApiPropertyOptional({
    description:
      'Refresh token. Optional if sent via the httpOnly cs2_refresh_token cookie.',
  })
  @IsOptional()
  @IsString()
  refreshToken?: string;
}

export class TwoFactorCodeDto {
  @ApiProperty({ example: '123456', description: 'TOTP code or recovery code' })
  @IsString()
  @IsNotEmpty()
  code!: string;
}

export class TwoFactorAuthenticateDto {
  @ApiProperty({ description: '2FA ticket returned by /auth/login' })
  @IsString()
  @IsNotEmpty()
  ticket!: string;

  @ApiProperty({ example: '123456' })
  @IsString()
  @IsNotEmpty()
  code!: string;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  rememberMe?: boolean;
}
