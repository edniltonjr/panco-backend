import { ROLE_PERMISSIONS_REPOSITORY } from '@modules/rbac/domain/repositories/role-permission.constants';
import { IRolePermissionRepository } from '@modules/rbac/domain/repositories/role-permission.repository.interface';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class AssignPermissionToRoleUseCase {
  constructor(
    @Inject(ROLE_PERMISSIONS_REPOSITORY)
    private readonly rolePermissionRepository: IRolePermissionRepository,
  ) {}

  async execute(roleId: string, permissionId: string): Promise<void> {
    await this.rolePermissionRepository.assignPermissionToRole(
      roleId,
      permissionId,
    );
  }
}
