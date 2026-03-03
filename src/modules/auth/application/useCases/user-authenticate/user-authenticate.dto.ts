import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';

export const SignInSchema = z.object({
  email: z.preprocess(
    (val) => (typeof val === 'string' ? val : ''),
    z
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
});

export class SignInDto extends createZodDto(SignInSchema) {}
