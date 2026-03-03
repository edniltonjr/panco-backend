import { User } from '../entities/user.entity';
import { Prisma, UserStatus } from '@prisma/client';

export interface CreateUserDto {
  name: string;
  cpf: string;
  email: string;
  password: string;
  role: 'ADMIN' | 'JUDGE' | 'VIEWER';
  status?: UserStatus; // 👈 opcional na criação, default = PENDING
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
  cpf?: string;
  password?: string;
  status?: UserStatus; // 👈 agora é possível atualizar o status
}

export interface UserResponseDto {
  id: string;
  name: string;
  cpf: string;
  email: string;
  roles: string[];
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

export interface UserFiltersDto {
  name?: string;
  email?: string;
  role?: 'ADMIN' | 'JUDGE' | 'VIEWER';
  status?: UserStatus;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export interface IUsersRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findByCpf(cpf: string): Promise<User | null>;
  create(user: User, tx?: Prisma.TransactionClient): Promise<User>;
  listAll(
    page: number,
    limit: number,
    filters?: UserFiltersDto,
  ): Promise<PaginatedResult<UserResponseDto>>;
  update(
    id: string,
    data: UpdateUserDto,
    tx?: Prisma.TransactionClient,
  ): Promise<void>;
  getRolesByUserId(userId: string): Promise<{ id: string; name: string }[]>;
  getPermissionsByUserId(
    userId: string,
  ): Promise<{ id: string; name: string }[]>;
}
