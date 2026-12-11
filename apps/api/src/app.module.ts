import { Module } from '@nestjs/common';
import { AuthModule as BetterAuthModule } from '@thallesp/nestjs-better-auth';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { AuthService } from './auth/auth.service.js';

@Module({
  imports: [
    BetterAuthModule.forRootAsync({
      imports: [AuthModule],
      inject: [AuthService],
      useFactory: (authService: AuthService) => ({ auth: authService.auth }),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
