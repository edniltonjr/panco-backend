import { CreatePermissionDto } from '@modules/rbac/application/useCases/create-permission/create-permission.dto';
import { PermissionEntity } from '../entities/permission.entity';
import { PermissionResponseDto } from '@modules/rbac/application/useCases/list-permissions/list-permissions.dto';

export interface IPermissionsRepository {
  create(data: CreatePermissionDto): Promise<void>;
  listAll(): Promise<PermissionResponseDto[]>;
  findById(id: string): Promise<PermissionEntity | null>;
  findByName(name: string): Promise<PermissionEntity | null>;
  update(id: string, data: Partial<PermissionEntity>): Promise<void>;
  delete(id: string): Promise<void>;
  listPermissionsByUserId(userId: string): Promise<PermissionEntity[]>;
}
