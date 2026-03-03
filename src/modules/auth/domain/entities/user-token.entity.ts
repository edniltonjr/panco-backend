import { Entity } from '@shared/core/entity';

export interface UserTokenProps {
  userId: string;
  token: string;
  type: string;
  expiresAt: Date;
  usedAt?: Date | null;
  createdAt?: string;
  updatedAt?: string;
}

export class UserToken extends Entity<UserTokenProps> {
  private constructor(props: UserTokenProps, id?: string) {
    super(props, id);
  }

  public static create(props: UserTokenProps, id?: string): UserToken {
    if (!props.userId) throw new Error('O ID do usuário é obrigatório.');
    if (!props.token) throw new Error('O token é obrigatório.');
    if (!props.expiresAt) throw new Error('A data de expiração é obrigatória.');

    const userTokenProps: UserTokenProps = {
      ...props,
      type: 'forgot_password',
      usedAt: props.usedAt ?? null,
      createdAt: props.createdAt ?? '',
      updatedAt: props.updatedAt ?? '',
    };

    return new UserToken(userTokenProps, id);
  }

  public isExpired(): boolean {
    return new Date() > this.props.expiresAt;
  }

  public isUsed(): boolean {
    return !!this.props.usedAt;
  }

  public get userId(): string {
    return this.props.userId;
  }
  public get token(): string {
    return this.props.token;
  }
  public get type(): string {
    return this.props.type;
  }
  public get expiresAt(): Date {
    return this.props.expiresAt;
  }
  public get usedAt(): Date | null {
    return this.props.usedAt ?? null;
  }
  public get createdAt(): string {
    return this.props.createdAt;
  }
  public get updatedAt(): string {
    return this.props.updatedAt;
  }
}
