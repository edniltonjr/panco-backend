import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { jwtConstants } from '@shared/constants/jwt.constants';
import { PrismaService } from '@shared/infra/database/prisma/prisma.service';
import { I18nTranslations } from 'src/i18n/i18n.generated';
import { I18nService } from 'nestjs-i18n';
import { LoggerService } from '@shared/infra/providers/logger/logger.service.interface';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService<I18nTranslations>,
    @Inject('LoggerService')
    private readonly logger: LoggerService,
  ) {}
  async canActivate(context: ExecutionContext): Promise<any> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException();
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: jwtConstants.secret,
      });

      request['user'] = payload;

      const now = new Date();
      const activeCampaign = await this.prisma.campaign.findFirst({
        where: {
          startsAt: { lte: now },
          endsAt: { gte: now },
        },
        orderBy: { startsAt: 'asc' },
      });

      if (activeCampaign) {
        request['campaign'] = activeCampaign;
      }
    } catch (err) {
      await this.logger.warn(`Error Message: ${err.message}`);
      throw new UnauthorizedException(err.message);
    }

    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers['authorization']?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
