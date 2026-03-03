import { Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';

@Injectable()
export class CustomThrottlerGuard extends ThrottlerGuard {
  protected async getTracker(req: Record<string, any>): Promise<string> {
    // Por usuário autenticado
    if (req.user?.id) {
      return `user-${req.user.id}`;
    }

    // Por campaign
    if (req.headers['x-campaign-id']) {
      return `campaign-${req.headers['x-campaign-id']}`;
    }

    // Normalizar IPv6-mapped IPv4 (::ffff:127.0.0.1 → 127.0.0.1)
    const ip = (req.ips?.[0] || req.ip)?.replace(/^::ffff:/, '');

    return ip;
  }
}
