import { registerAs } from '@nestjs/config';

/**
 * Economy configuration, sourced from environment variables.
 * Registered under the `economy` namespace (inject with ConfigService /
 * @Inject(economyConfig.KEY)).
 */
export interface EconomyConfig {
  /** Shared secret the Discord bot sends in the `x-bot-key` header. */
  botApiKey: string;
}

export default registerAs('economy', (): EconomyConfig => ({
  botApiKey: process.env.BOT_API_KEY ?? '',
}));
