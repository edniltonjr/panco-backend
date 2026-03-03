import { ApiProperty } from '@nestjs/swagger';
import { z } from 'zod';

export const CreateUserSchema = z.object({
  name: z.preprocess(
    (val) => (typeof val === 'string' ? val : ''),
    z
      .string()
      .min(2, { message: 'validation.NAME_MIN_LENGTH' })
      .refine((val) => val !== '', { message: 'validation.NAME_REQUIRED' }),
  ),

  cpf: z.preprocess(
    (val) => (typeof val === 'string' ? val : ''),
    z
      .string()
      .length(11, { message: 'validation.CPF_LENGTH' })
      .refine((val) => /^\d{11}$/.test(val), {
        message: 'validation.CPF_INVALID',
      })
      .refine((val) => val !== '', { message: 'validation.CPF_REQUIRED' }),
  ),

  email: z.preprocess(
    (val) => (typeof val === 'string' ? val : ''),
    z
      .string()
      .email({ message: 'validation.INVALID_EMAIL' })
      .refine((val) => val !== '', { message: 'validation.EMAIL_REQUIRED' }),
  ),

  password: z.preprocess(
    (val) => (typeof val === 'string' ? val : ''),
    z
      .string()
      .min(8, { message: 'validation.PASSWORD_MIN_LENGTH' })
      .refine((val) => val !== '', { message: 'validation.PASSWORD_REQUIRED' }),
  ),

  role: z
    .enum(['ADMIN', 'JUDGE', 'VIEWER'])
    .refine((val) => ['ADMIN', 'JUDGE', 'VIEWER'].includes(val), {
      message: 'validation.INVALID_ROLE',
    }),
});

type CreateUserDtoType = z.infer<typeof CreateUserSchema>;

export class CreateUserDto implements CreateUserDtoType {
  @ApiProperty({
    description: 'Nome completo do usuário.',
    example: 'Ednilton Júnior',
  })
  name: string;

  @ApiProperty({
    description: 'CPF do usuário (somente números, 11 dígitos).',
    example: '12345678901',
  })
  cpf: string;

  @ApiProperty({
    description: 'Email do usuário.',
    example: 'junior.santos@email.com',
  })
  email: string;

  @ApiProperty({
    description: 'Senha do usuário (mínimo 8 caracteres).',
    example: 'SenhaForte123',
  })
  password: string;

  @ApiProperty({
    description: 'Perfil/role do usuário.',
    example: 'ADMIN',
    enum: ['ADMIN', 'JUDGE', 'VIEWER'],
  })
  role: 'ADMIN' | 'JUDGE' | 'VIEWER';
}
