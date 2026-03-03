import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { LoggerService } from '../providers/logger/logger.service.interface';

@Injectable()
export class LogContextInterceptor implements NestInterceptor {
  constructor(private readonly logger: LoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();

    const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    const userAgent = req.headers['user-agent'] || 'unknown';
    const method = req.method;
    const url = req.originalUrl;

    this.logger.debug(
      `Incoming ${method} request to ${url} from ${ip} (${userAgent})`,
      'HTTP',
    );

    const start = Date.now();

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - start;
        this.logger.log(
          `Request ${method} ${url} completed in ${duration}ms from ${ip} (${userAgent})`,
          'HTTP',
        );
      }),
    );
  }
}
