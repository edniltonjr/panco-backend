import { ApiProperty } from '@nestjs/swagger';
import { z } from 'zod';

export const CreateCampaignSchema = z
  .object({
    name: z.preprocess(
      (val) => (typeof val === 'string' ? val : ''),
      z
        .string()
        .min(2, { message: 'validation.CAMPAIGN_NAME_MIN_LENGTH' })
        .refine((val) => val !== '', {
          message: 'validation.CAMPAIGN_NAME_REQUIRED',
        }),
    ),

    description: z.preprocess(
      (val) => (typeof val === 'string' ? val : undefined),
      z.string().optional(),
    ),

    startDate: z.preprocess((val) => {
      if (typeof val === 'string' || val instanceof Date)
        return new Date(val as any);
      return val;
    }, z.date()),

    endDate: z.preprocess((val) => {
      if (typeof val === 'string' || val instanceof Date)
        return new Date(val as any);
      return val;
    }, z.date()),
  })
  .superRefine((data, ctx) => {
    if (data.startDate && data.endDate && data.endDate <= data.startDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'validation.CAMPAIGN_END_DATE_AFTER_START',
        path: ['endDate'],
      });
    }
  });

type CreateCampaignDtoType = z.infer<typeof CreateCampaignSchema>;

export class CreateCampaignDto implements CreateCampaignDtoType {
  @ApiProperty({
    description: 'O nome da campanha.',
    example: 'Campanha de Natal 2025',
  })
  name: string;

  @ApiProperty({
    description: 'Uma descrição detalhada da campanha.',
    example: 'Campanha para promover os produtos de fim de ano.',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Data de início da campanha (formato ISO 8601).',
    example: '2025-12-01T00:00:00.000Z',
  })
  startDate: Date;

  @ApiProperty({
    description: 'Data de término da campanha (formato ISO 8601).',
    example: '2025-12-31T23:59:59.000Z',
  })
  endDate: Date;
}
