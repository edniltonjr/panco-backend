import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/infra/database/prisma/prisma.service';
import { TimezoneService } from '@shared/infra/timezone/timezone.service';
import { Prisma } from '@prisma/client';
import { IUserTokenRepository } from '@modules/auth/domain/repositories/user-token.repository.interface';
import { UserToken } from '@modules/auth/domain/entities/user-token.entity';
import { UserTokenMapper } from '@modules/auth/application/mappers/user-token.mapper';

@Injectable()
export class UserTokenPrismaRepository implements IUserTokenRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly timezoneService: TimezoneService,
  ) {}

  async create(
    userToken: UserToken,
    tx?: Prisma.TransactionClient,
  ): Promise<void> {
    const client = tx ?? this.prisma;
    const data = UserTokenMapper.toPrismaModel(userToken);
    await client.userToken.create({ data });
  }

  async findByToken(token: string): Promise<UserToken | null> {
    const rawToken = await this.prisma.userToken.findFirst({
      where: { token, type: 'forgot_password' },
    });

    if (!rawToken) {
      return null;
    }

    return UserTokenMapper.toEntity(
      rawToken,
      this.timezoneService.getTimezone(),
    );
  }

  async markAsUsed(
    token: string,
    tx?: Prisma.TransactionClient,
  ): Promise<void> {
    const client = tx ?? this.prisma;
    await client.userToken.updateMany({
      where: { token, type: 'forgot_password' },
      data: { used_at: new Date() },
    });
  }
}
