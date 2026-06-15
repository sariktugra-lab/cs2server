import { Module } from '@nestjs/common';
import { UsersService } from './users.service';

/**
 * UsersModule — exposes UsersService. PrismaService is available globally via
 * the @Global PrismaModule, so it does not need re-importing here.
 */
@Module({
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
