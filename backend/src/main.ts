import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
import { PrismaService } from './prisma/prisma.service';

// Prisma returns `BigInt` for 64-bit columns; JSON.stringify cannot serialize it
// natively, so we render BigInt as a string across all API responses.
(BigInt.prototype as unknown as { toJSON: () => string }).toJSON = function () {
  return this.toString();
};

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());
  app.enableCors({ origin: true, credentials: true });

  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, transform: true }),
  );

  // Close Prisma connections gracefully on shutdown.
  const prisma = app.get(PrismaService);
  prisma.enableShutdownHooks(app);

  // ---- Swagger / OpenAPI ----------------------------------------------------
  const config = new DocumentBuilder()
    .setTitle('CS2 Server Platform API')
    .setDescription('REST API for the CS2 community platform (users, players, economy, market, battle pass, forum and more).')
    .setVersion('1.0')
    .addBearerAuth()
    .addApiKey({ type: 'apiKey', name: 'x-bot-key', in: 'header' }, 'bot-key')
    .addTag('auth', 'Authentication & account linking')
    .addTag('users', 'Users, roles & permissions')
    .addTag('players', 'Player profiles, statistics & matches')
    .addTag('clans', 'Clans & members')
    .addTag('economy', 'Coins, transactions, items, inventory, market')
    .addTag('progression', 'VIP, achievements, missions, battle pass, cases')
    .addTag('community', 'News, comments, forum, gallery, events')
    .addTag('moderation', 'Reports, bans, notifications')
    .addTag('system', 'Server status & AI analysis')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
