import { z } from 'zod';

export const AssignRoleSchema = z.object({
  userId: z.uuid({ message: 'validation.INVALID_USER_ID' }),
  roleId: z.uuid({ message: 'validation.INVALID_ROLE_ID' }),
});

type AssignRoleDtoType = z.infer<typeof AssignRoleSchema>;

export class AssignRoleDto implements AssignRoleDtoType {
  userId!: string;
  roleId!: string;
}
