import { Entity } from '@shared/core/entity';

export interface RolePermissionProps {
  roleId: string;
  permissionId: string;
  createdAt?: string;
  updatedAt?: string;
}

export class RolePermissionEntity extends Entity<RolePermissionProps> {
  private constructor(props: RolePermissionProps, id?: string) {
    super(props, id);
  }

  public static create(
    props: RolePermissionProps,
    id?: string,
  ): RolePermissionEntity {
    if (!props.roleId) {
      throw new Error('O roleId é obrigatório.');
    }

    if (!props.permissionId) {
      throw new Error('O permissionId é obrigatório.');
    }

    const rolePermissionProps: RolePermissionProps = {
      ...props,
      createdAt: props.createdAt ?? '',
      updatedAt: props.updatedAt ?? '',
    };

    return new RolePermissionEntity(rolePermissionProps, id);
  }

  public get roleId(): string {
    return this.props.roleId;
  }

  public get permissionId(): string {
    return this.props.permissionId;
  }

  public get createdAt(): string {
    return this.props.createdAt;
  }

  public get updatedAt(): string {
    return this.props.updatedAt;
  }

  public matches(roleId: string, permissionId: string): boolean {
    return this.roleId === roleId && this.permissionId === permissionId;
  }
}
