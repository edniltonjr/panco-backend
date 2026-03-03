import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Inject,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from './rbac.decorator';
import { RequestWithUser } from '@shared/types/request-with-user';
import { PermissionsRepository } from '@modules/rbac/infra/repositories/permission.prisma.repository';
import { PERMISSION_REPOSITORY } from '@modules/rbac/domain/repositories/permission.constants';
import { LoggerService } from '@shared/infra/providers/logger/logger.service.interface';

@Injectable()
export class RbacGuard implements CanActivate {
  constructor(
    private reflector: Reflector,

    @Inject(PERMISSION_REPOSITORY)
    private readonly permissionsRepository: PermissionsRepository,
    @Inject('LoggerService')
    private readonly logger: LoggerService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user;

    if (!user) {
      await this.logger.warn(
        'Unauthorized access attempt to a protected route without authentication.',
      );
      throw new ForbiddenException('Usuário não autenticado');
    }

    const userPermissions =
      await this.permissionsRepository.listPermissionsByUserId(user.id);

    const permissionNames = userPermissions.map((perm) => perm.name);

    const hasPermission = requiredPermissions.every((perm) =>
      permissionNames.includes(perm),
    );

    if (!hasPermission) {
      await this.logger.warn(
        `User ID ${user.id} attempted to access a route without sufficient permissions. Required: ${requiredPermissions.join(
          ', ',
        )}, User Permissions: ${permissionNames.join(', ')}`,
      );
      throw new ForbiddenException('Acesso negado');
    }

    return true;
  }
}
