import { Entity } from '@shared/core/entity';

export interface PermissionProps {
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export class PermissionEntity extends Entity<PermissionProps> {
  private constructor(props: PermissionProps, id?: string) {
    super(props, id);
  }

  public static create(props: PermissionProps, id?: string): PermissionEntity {
    if (!props.name || props.name.trim().length < 2) {
      throw new Error(
        'O nome da permissão é obrigatório e deve ter pelo menos 2 caracteres.',
      );
    }

    const permissionProps: PermissionProps = {
      ...props,
    };

    return new PermissionEntity(permissionProps, id);
  }

  public get name(): string {
    return this.props.name;
  }

  public get description(): string | undefined {
    return this.props.description;
  }

  public get createdAt(): string {
    return this.props.createdAt;
  }

  public get updatedAt(): string {
    return this.props.updatedAt;
  }

  public equals(permission: PermissionEntity): boolean {
    return this.id === permission.id || this.name === permission.name;
  }
}
