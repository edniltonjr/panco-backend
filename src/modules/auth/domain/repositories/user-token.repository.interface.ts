import { UserToken } from '../entities/user-token.entity';
import { Prisma } from '@prisma/client';

export interface IUserTokenRepository {
  create(userToken: UserToken, tx?: Prisma.TransactionClient): Promise<void>;
  findByToken(token: string): Promise<UserToken | null>;
  markAsUsed(token: string, tx?: Prisma.TransactionClient): Promise<void>;
}
