import { z } from 'zod';

export const CreatePermissionSchema = z.object({
  name: z.preprocess(
    (val) => (typeof val === 'string' ? val : ''),
    z
      .string()
      .min(2, { message: 'validation.PERMISSION_NAME_MIN_LENGTH' })
      .refine((val) => val !== '', {
        message: 'validation.PERMISSION_NAME_REQUIRED',
      }),
  ),

  description: z.preprocess(
    (val) => (typeof val === 'string' ? val : undefined),
    z.string().optional(),
  ),
});

type CreatePermissionDtoType = z.infer<typeof CreatePermissionSchema>;

export class CreatePermissionDto implements CreatePermissionDtoType {
  name!: string;
  description?: string;
}
