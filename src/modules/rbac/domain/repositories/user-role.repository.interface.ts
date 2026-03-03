import { UserRoleEntity } from '../entities/user-role.entity';

export interface IUserRoleRepository {
  assignRoleToUser(userId: string, roleId: string): Promise<void>;
  removeRoleFromUser(userId: string, roleId: string): Promise<void>;
  listRolesByUserId(userId: string): Promise<UserRoleEntity[]>;
  listUsersByRoleId(roleId: string): Promise<UserRoleEntity[]>;
  hasRole(userId: string, roleId: string): Promise<boolean>;
}
