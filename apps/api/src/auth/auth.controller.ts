import { Controller, Get } from '@nestjs/common';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';
import { AuthService } from './auth.service.js';

@Controller('api/auth-settings')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get()
  @AllowAnonymous()
  getSettings() {
    return this.authService.getSettings();
  }
}
