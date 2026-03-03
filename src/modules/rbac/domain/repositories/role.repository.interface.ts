import { CreateRoleDto } from '@modules/rbac/application/useCases/create-role/create-role.dto';
import { RoleEntity } from '../entities/role.entity';
import { RoleResponseDto } from '@modules/rbac/application/useCases/list-roles/list-roles.dto';

export interface IRolesRepository {
  create(data: CreateRoleDto): Promise<void>;
  listAll(): Promise<RoleResponseDto[]>;
  findById(id: string): Promise<RoleEntity | null>;
  findByName(name: string): Promise<RoleEntity | null>;
  update(id: string, data: Partial<CreateRoleDto>): Promise<void>;
  delete(id: string): Promise<void>;
}
