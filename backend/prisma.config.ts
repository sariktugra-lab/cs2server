import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

/**
 * Prisma 7 configuration.
 *
 * In Prisma 7 the datasource connection URL is no longer read from
 * `schema.prisma`. Migration / introspection commands read it from here, while
 * the runtime `PrismaClient` connects through a driver adapter (see
 * `src/prisma/prisma.service.ts`).
 */
export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    url: env('DATABASE_URL'),
    shadowDatabaseUrl: env('SHADOW_DATABASE_URL'),
  },
  migrations: {
    path: 'prisma/migrations',
    // `prisma db seed` runs this command.
    seed: 'ts-node --compiler-options {"module":"CommonJS"} prisma/seed.ts',
  },
});
