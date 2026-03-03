import { Entity } from '@shared/core/entity';
import { PermissionEntity } from './permission.entity';

export interface RoleProps {
  name: string;
  description: string;
  permissions?: PermissionEntity[];
  createdAt?: string;
  updatedAt?: string;
}

export class RoleEntity extends Entity<RoleProps> {
  private constructor(props: RoleProps, id?: string) {
    super(props, id);
  }

  public static create(props: RoleProps, id?: string): RoleEntity {
    if (!props.name || props.name.trim().length < 2) {
      throw new Error(
        'O nome da role é obrigatório e deve ter pelo menos 2 caracteres.',
      );
    }

    const roleProps: RoleProps = {
      ...props,
      permissions: props.permissions ?? [],
      createdAt: props.createdAt ?? '',
      updatedAt: props.updatedAt ?? '',
    };

    return new RoleEntity(roleProps, id);
  }

  public get name(): string {
    return this.props.name;
  }

  public get description(): string | undefined {
    return this.props.description;
  }

  public get permissions(): PermissionEntity[] {
    return this.props.permissions ?? [];
  }

  public get createdAt(): string {
    return this.props.createdAt;
  }

  public get updatedAt(): string {
    return this.props.updatedAt;
  }

  public addPermission(permission: PermissionEntity): void {
    if (!this.permissions.find((p) => p.id === permission.id)) {
      this.props.permissions.push(permission);
    }
  }

  public removePermission(permissionId: string): void {
    this.props.permissions = this.permissions.filter(
      (p) => p.id !== permissionId,
    );
  }
}
