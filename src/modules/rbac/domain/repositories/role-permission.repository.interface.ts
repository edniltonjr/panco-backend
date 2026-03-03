import { RolePermissionEntity } from '../entities/role-permission.entity';

export interface IRolePermissionRepository {
  assignPermissionToRole(roleId: string, permissionId: string): Promise<void>;
  removePermissionFromRole(roleId: string, permissionId: string): Promise<void>;
  listPermissionsByRoleId(roleId: string): Promise<RolePermissionEntity[]>;
  listRolesByPermissionId(
    permissionId: string,
  ): Promise<RolePermissionEntity[]>;
  hasPermission(roleId: string, permissionId: string): Promise<boolean>;
}
