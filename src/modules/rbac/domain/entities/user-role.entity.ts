import { Entity } from '@shared/core/entity';

export interface UserRoleProps {
  userId: string;
  roleId: string;
  createdAt?: string;
  updatedAt?: string;
}

export class UserRoleEntity extends Entity<UserRoleProps> {
  private constructor(props: UserRoleProps, id?: string) {
    super(props, id);
  }

  public static create(props: UserRoleProps, id?: string): UserRoleEntity {
    if (!props.userId || props.userId.trim().length === 0) {
      throw new Error('O userId é obrigatório.');
    }

    if (!props.roleId || props.roleId.trim().length === 0) {
      throw new Error('O roleId é obrigatório.');
    }

    const userRoleProps: UserRoleProps = {
      ...props,
      createdAt: props.createdAt ?? '',
      updatedAt: props.updatedAt ?? '',
    };

    return new UserRoleEntity(userRoleProps, id);
  }

  public get userId(): string {
    return this.props.userId;
  }

  public get roleId(): string {
    return this.props.roleId;
  }

  public get createdAt(): string {
    return this.props.createdAt;
  }

  public get updatedAt(): string {
    return this.props.updatedAt;
  }

  public matches(userId: string, roleId: string): boolean {
    return this.userId === userId && this.roleId === roleId;
  }
}
