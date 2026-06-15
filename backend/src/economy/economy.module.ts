import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import economyConfig from './economy.config';
import { EconomyController } from './economy.controller';
import { WalletService } from './wallet.service';
import { BotKeyGuard } from './guards/bot-key.guard';

/**
 * EconomyModule — coin wallet & ledger. PrismaService is global; the guards from
 * AuthModule (JWT/roles/permissions) are global too, so this module only adds
 * its own economy config (for the bot key) and the BotKeyGuard.
 */
@Module({
  imports: [ConfigModule.forFeature(economyConfig)],
  controllers: [EconomyController],
  providers: [WalletService, BotKeyGuard],
  exports: [WalletService],
})
export class EconomyModule {}
