import {
  PipeTransform,
  ArgumentMetadata,
  BadRequestException,
  Inject,
} from '@nestjs/common';
import { LoggerService } from '@shared/infra/providers/logger/logger.service.interface';
import { ZodError, z } from 'zod';
import { fromZodError } from 'zod-validation-error';

export class ZodValidationPipe implements PipeTransform {
  constructor(
    private schema: z.ZodType,
    @Inject('LoggerService')
    private readonly logger: LoggerService,
  ) {}

  transform(value: unknown, _metadata: ArgumentMetadata) {
    try {
      const parsedValue = this.schema.parse(value);
      return parsedValue;
    } catch (error) {
      if (error instanceof ZodError) {
        const validationError = fromZodError(error);

        this.logger.warn(`Validation failed: ${validationError.message}`);

        throw new BadRequestException({
          statusCode: 400,
          message: 'Validation failed',
          errors: validationError.details as any,
        });
      }

      this.logger.error('Unexpected error during validation', error);

      throw new BadRequestException('Validation failed');
    }
  }
}
