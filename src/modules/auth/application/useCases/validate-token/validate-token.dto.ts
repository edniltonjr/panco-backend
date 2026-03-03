import { ApiProperty } from '@nestjs/swagger';
import { z } from 'zod';

export const ValidateTokenSchema = z.object({
  token: z
    .string({ error: 'validation.TOKEN_REQUIRED' })
    .nonempty({ message: 'validation.TOKEN_REQUIRED' }),
});

type ValidateTokenDtoType = z.infer<typeof ValidateTokenSchema>;

export class ValidateTokenDto implements ValidateTokenDtoType {
  @ApiProperty({
    description: 'Código de 6 dígitos ou token de validação.',
    example: '123456',
  })
  token: string;
}
