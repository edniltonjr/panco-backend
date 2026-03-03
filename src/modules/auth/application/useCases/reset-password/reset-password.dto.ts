import { ApiProperty } from '@nestjs/swagger';
import { z } from 'zod';

export const ResetPasswordSchema = z.object({
  token: z.preprocess(
    (val) => (typeof val === 'string' ? val : ''),
    z.string().nonempty({ message: 'validation.TOKEN_REQUIRED' }),
  ),
  password: z.preprocess(
    (val) => (typeof val === 'string' ? val : ''),
    z
      .string()
      .min(8, { message: 'validation.PASSWORD_MIN_LENGTH' })
      .refine((val) => val !== '', { message: 'validation.PASSWORD_REQUIRED' }),
  ),
});

type ResetPasswordDtoType = z.infer<typeof ResetPasswordSchema>;

export class ResetPasswordDto implements ResetPasswordDtoType {
  @ApiProperty({
    description: 'Token recebido por e-mail para redefinir a senha.',
    example: 'a1b2c3d4e5f6...',
  })
  token: string;

  @ApiProperty({
    description: 'Nova senha do usuário (mínimo 8 caracteres).',
    example: 'NovaSenha@123',
  })
  password: string;
}
