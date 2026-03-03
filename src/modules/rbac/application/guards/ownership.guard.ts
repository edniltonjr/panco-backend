import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Inject,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { OWNERSHIP_KEY } from './ownership.decorator';
import { RequestWithUser } from '@shared/types/request-with-user';
import { LoggerService } from '@shared/infra/providers/logger/logger.service.interface';

@Injectable()
export class OwnershipGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    @Inject('LoggerService')
    private readonly logger: LoggerService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const ownershipField = this.reflector.getAllAndOverride<string>(
      OWNERSHIP_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!ownershipField) return true;

    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user;

    if (!user) {
      this.logger.warn(
        'Unauthorized access attempt to a protected route without authentication.',
      );
      throw new ForbiddenException('Usuário não autenticado');
    }

    // ADMIN sempre pode, não altera participantId
    if (user.roles.includes('ADMIN')) return true;

    // PARTICIPANT só pode agir sobre seus próprios recursos
    if (user.roles.includes('PARTICIPANT')) {
      request[ownershipField] = user.id; // salva no request
      return true;
    }

    return true;
  }
}
