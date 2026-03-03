import { Inject, Injectable } from '@nestjs/common';
import { IUsersRepository } from '@modules/users/domain/repositories/user.repository.interface';
import { USERS_REPOSITORY } from '@modules/users/infra/repositories/user.constants';
import {
  PaginatedResult,
  UserFiltersDto,
  UserResponseDto,
} from '@modules/users/domain/repositories/user.repository.interface';

@Injectable()
export class ListUsersUseCase {
  constructor(
    @Inject(USERS_REPOSITORY)
    private readonly userRepository: IUsersRepository,
  ) {}

  async execute(
    page: number,
    limit: number,
    filters: UserFiltersDto = {},
  ): Promise<PaginatedResult<UserResponseDto>> {
    return this.userRepository.listAll(page, limit, filters);
  }
}
