import { z } from 'zod';

export const CreateRoleSchema = z.object({
  name: z.preprocess(
    (val) => (typeof val === 'string' ? val : ''),
    z
      .string()
      .min(2, { message: 'validation.ROLE_NAME_MIN_LENGTH' })
      .refine((val) => val !== '', {
        message: 'validation.ROLE_NAME_REQUIRED',
      }),
  ),

  description: z.preprocess(
    (val) => (typeof val === 'string' ? val : undefined),
    z.string().optional(),
  ),
});

type CreateRoleDtoType = z.infer<typeof CreateRoleSchema>;

export class CreateRoleDto implements CreateRoleDtoType {
  name: string;
  description?: string;
}
