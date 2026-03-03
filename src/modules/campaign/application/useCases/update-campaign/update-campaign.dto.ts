import { ApiProperty } from '@nestjs/swagger';
import { z } from 'zod';

export const UpdateCampaignSchema = z
  .object({
    name: z
      .string()
      .min(2, { message: 'validation.CAMPAIGN_NAME_MIN_LENGTH' })
      .optional(),
    description: z.string().optional(),
    startDate: z.preprocess((val) => {
      const date = new Date(val as string | Date);
      return isNaN(date.getTime()) ? undefined : date;
    }, z.date().optional()),
    endDate: z.preprocess((val) => {
      const date = new Date(val as string | Date);
      return isNaN(date.getTime()) ? undefined : date;
    }, z.date().optional()),
  })
  .superRefine((data, ctx) => {
    if (data.startDate && data.endDate && data.endDate <= data.startDate) {
      ctx.addIssue({
        code: 'custom',
        message: 'validation.CAMPAIGN_END_DATE_AFTER_START',
        path: ['endDate'],
      });
    }
  });

type UpdateCampaignDtoType = z.infer<typeof UpdateCampaignSchema>;

export class UpdateCampaignDto implements UpdateCampaignDtoType {
  @ApiProperty({
    description: 'O novo nome da campanha.',
    example: 'Campanha de Fim de Ano',
    required: false,
  })
  name?: string;

  @ApiProperty({
    description: 'A nova descrição da campanha.',
    example: 'Descrição atualizada da campanha.',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Nova data de início da campanha (formato ISO 8601).',
    example: '2025-11-20T00:00:00.000Z',
    required: false,
  })
  startDate?: Date;

  @ApiProperty({
    description: 'Nova data de término da campanha (formato ISO 8601).',
    example: '2026-01-10T23:59:59.000Z',
    required: false,
  })
  endDate?: Date;
}
