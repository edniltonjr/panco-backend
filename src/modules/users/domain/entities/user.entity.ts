import { UserStatus } from '@prisma/client';
import { Entity } from '@shared/core/entity';

export interface UserProps {
  name: string;
  email: string;
  cpf?: string;
  password: string;
  roles?: string[];
  participantId?: string | null;
  status: UserStatus;
  createdAt?: string;
  updatedAt?: string;
}

export class User extends Entity<UserProps> {
  private constructor(props: UserProps, id?: string) {
    super(props, id);
  }

  public static create(props: UserProps, id?: string): User {
    if (!props.name || props.name.trim().length < 2) {
      throw new Error(
        'O nome do usuário é obrigatório e deve ter pelo menos 2 caracteres.',
      );
    }
    if (!props.email) {
      throw new Error('O e-mail é obrigatório.');
    }
    if (!props.password) {
      throw new Error('A senha é obrigatória.');
    }

    const userProps: UserProps = {
      ...props,
      roles: props.roles ?? [],
      status: props.status,
      createdAt: props.createdAt ?? '',
      updatedAt: props.updatedAt ?? '',
    };

    return new User(userProps, id);
  }

  public get name(): string {
    return this.props.name;
  }

  public get email(): string {
    return this.props.email;
  }

  public get cpf(): string {
    return this.props.cpf ?? '';
  }

  public get password(): string {
    return this.props.password;
  }

  public get createdAt(): string {
    return this.props.createdAt;
  }

  public get updatedAt(): string {
    return this.props.updatedAt;
  }

  public get roles(): string[] {
    return this.props.roles ?? [];
  }

  public get participantId(): string | null {
    return this.props.participantId ?? null;
  }

  public get status(): UserStatus {
    return this.props.status;
  }
}
