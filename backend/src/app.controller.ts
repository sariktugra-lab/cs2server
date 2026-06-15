import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { Public } from './auth/decorators/public.decorator';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // Public health/root route — opted out of the global JwtAuthGuard so existing
  // behaviour is preserved now that authentication is enabled platform-wide.
  @Public()
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
