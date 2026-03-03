import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Inject,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';
import { RequestWithUser } from '@shared/types/request-with-user';
import { LoggerService } from '@shared/infra/providers/logger/logger.service.interface';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    @Inject('LoggerService')
    private readonly logger: LoggerService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredRoles || requiredRoles.length === 0) return true;

    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user;

    if (!user) {
      this.logger.warn(
        'Unauthorized access attempt to a protected route without authentication.',
      );
      throw new ForbiddenException('Usuário não autenticado');
    }

    const hasRole = user.roles.some((role) => requiredRoles.includes(role));

    if (!hasRole) {
      this.logger.warn(
        `User ID ${user.id} attempted to access a route without sufficient roles. Required: ${requiredRoles.join(
          ', ',
        )}, User Roles: ${user.roles.join(', ')}`,
      );
      throw new ForbiddenException('Acesso negado');
    }

    return true;
  }
}
