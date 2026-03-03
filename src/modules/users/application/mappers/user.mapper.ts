import { User } from '@modules/users/domain/entities/user.entity';
import { format } from 'date-fns-tz';

type PrismaUserWithRoles = any;

export class UserMapper {
  public static toUserEntity(
    raw: PrismaUserWithRoles,
    timezone: string = 'UTC',
  ): User {
    const formatStr = "yyyy-MM-dd'T'HH:mm:ssXXX";

    const roleNames = raw.roles?.map((r) => r.role.name) ?? [];
    return User.create(
      {
        name: raw.name,
        email: raw.email,
        cpf: raw.cpf,
        password: raw.password,
        roles: roleNames,
        status: raw.status,
        createdAt: format(raw.createdAt, formatStr, { timeZone: timezone }),
        updatedAt: format(raw.updatedAt, formatStr, { timeZone: timezone }),
      },
      raw.id,
    );
  }

  public static toPrismaModel(
    user: User,
  ): Record<string, any> {
    return {
      name: user.name,
      email: user.email,
      cpf: user.cpf,
      password: user.props.password,
      status: user.status,
    };
  }

  public static toResponse(user: User, timezone: string = 'UTC') {
    const formatStr = "yyyy-MM-dd'T'HH:mm:ssXXX";

    return {
      id: user.id,
      name: user.name,
      email: user.props.email,
      cpf: user.props.cpf,
      roles: user.roles, // array de roles
      status: user.status,
      createdAt: format(user.createdAt, formatStr, { timeZone: timezone }),
      updatedAt: format(user.updatedAt, formatStr, { timeZone: timezone }),
    };
  }
}
