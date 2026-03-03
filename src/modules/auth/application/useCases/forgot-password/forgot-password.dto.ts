import { ApiProperty } from '@nestjs/swagger';
import { z } from 'zod';

export const ForgotPasswordSchema = z.object({
  email: z.preprocess(
    (val) => (typeof val === 'string' ? val : ''),
    z
      .email({ message: 'validation.INVALID_EMAIL' })
      .refine((val) => val !== '', { message: 'validation.EMAIL_REQUIRED' }),
  ),
});

type ForgotPasswordDtoType = z.infer<typeof ForgotPasswordSchema>;

export class ForgotPasswordDto implements ForgotPasswordDtoType {
  @ApiProperty({
    description: 'Email do usuário para solicitar a redefinição de senha.',
    example: 'usuario@email.com',
  })
  email: string;
}
