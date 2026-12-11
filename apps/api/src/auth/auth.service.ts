import { Injectable, Logger } from '@nestjs/common';
import { betterAuth } from 'better-auth';
import { prismaAdapter } from '@better-auth/prisma-adapter';
import { prisma } from '../lib/prisma.js';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private readonly resendApiKey = process.env.RESEND_API_KEY;
  private readonly sender = process.env.RESEND_FROM_EMAIL;

  private readonly socialProviders = {
    google: this.credentials(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
    ),
    discord: this.credentials(
      process.env.DISCORD_CLIENT_ID,
      process.env.DISCORD_CLIENT_SECRET,
    ),
  };

  readonly auth = betterAuth({
    appName: 'Test of the Jade Champion',
    baseURL: process.env.BETTER_AUTH_URL || 'http://localhost:5173',
    trustedOrigins: process.env.WEB_ORIGIN ? [process.env.WEB_ORIGIN] : [],
    database: prismaAdapter(prisma, { provider: 'postgresql' }),
    account: { accountLinking: { enabled: false } },
    emailAndPassword: {
      enabled: true,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword:
        this.resendApiKey && this.sender
          ? ({ user, url }) => this.sendPasswordReset(user.email, url)
          : undefined,
    },
    advanced: {
      backgroundTasks: {
        handler: (task) => {
          void task.catch(() =>
            this.logger.error('An authentication background task failed.'),
          );
        },
      },
    },
    socialProviders: this.socialProviders,
  });

  getSettings() {
    return {
      google: Boolean(this.socialProviders.google),
      discord: Boolean(this.socialProviders.discord),
      passwordReset: Boolean(this.resendApiKey && this.sender),
    };
  }

  private credentials(clientId?: string, clientSecret?: string) {
    return clientId && clientSecret ? { clientId, clientSecret } : undefined;
  }

  private async sendPasswordReset(email: string, url: string) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: this.sender,
        to: [email],
        subject: 'Reset your password',
        text: `Open this link to reset your password for Test of the Jade Champion:\n\n${url}\n\nIf you did not request a password reset, you can ignore this email.`,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      this.logger.error(
        `Resend rejected a password reset email (HTTP ${response.status}).`,
      );
    }
  }
}
