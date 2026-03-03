import { UserToken as PrismaUserToken } from '@prisma/client'; // <--- PASSO 1: ADICIONE ESTA LINHA
import { UserToken } from '@modules/auth/domain/entities/user-token.entity';
import { format } from 'date-fns-tz';

export class UserTokenMapper {
  public static toEntity(
    raw: PrismaUserToken,
    timezone: string = 'UTC',
  ): UserToken {
    const formatStr = "yyyy-MM-dd'T'HH:mm:ssXXX";

    return UserToken.create(
      {
        userId: raw.user_id,
        token: raw.token,
        type: raw.type,
        expiresAt: raw.expires_at,
        usedAt: raw.used_at,
        createdAt: format(raw.created_at, formatStr, { timeZone: timezone }),
        updatedAt: format(raw.updated_at, formatStr, { timeZone: timezone }),
      },
      raw.id,
    );
  }

  public static toPrismaModel(
    userToken: UserToken,
  ): Omit<PrismaUserToken, 'id' | 'created_at' | 'updated_at' | 'used_at'> {
    return {
      user_id: userToken.userId,
      token: userToken.token,
      type: userToken.type,
      expires_at: userToken.expiresAt,
    };
  }
}
