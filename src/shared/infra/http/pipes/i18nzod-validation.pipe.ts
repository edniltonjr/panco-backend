import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
  Scope,
  Type,
} from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import { ZodError, z } from 'zod';

export function I18nZodValidationPipe(schema: z.ZodType): Type<PipeTransform> {
  @Injectable({ scope: Scope.REQUEST })
  class I18nZodValidationPipeHost implements PipeTransform {
    constructor(private readonly i18n: I18nService) {}

    async transform(value: unknown, _metadata: ArgumentMetadata) {
      try {
        return schema.parse(value);
      } catch (error) {
        if (error instanceof ZodError) {
          const translatedErrors = await Promise.all(
            error.issues.map(async (issue) => ({
              path: issue.path.join('.'),
              message: await this.i18n.translate(issue.message),
            })),
          );

          throw new BadRequestException({
            statusCode: 400,
            message: 'Validation failed',
            errors: translatedErrors,
          });
        }

        throw new BadRequestException('Validation failed');
      }
    }
  }

  return I18nZodValidationPipeHost;
}
