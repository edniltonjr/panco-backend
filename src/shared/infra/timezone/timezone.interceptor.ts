import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Inject,
  Scope,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { REQUEST, ModuleRef, ContextIdFactory } from '@nestjs/core';
import { TimezoneService } from './timezone.service';

@Injectable({ scope: Scope.REQUEST })
export class TimezoneInterceptor implements NestInterceptor {
  constructor(
    private readonly moduleRef: ModuleRef,
    @Inject(REQUEST) private readonly request: any,
  ) {}

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const timezoneHeader =
      (this.request.headers['timezone'] as string) || 'America/Sao_Paulo';

    const contextId = ContextIdFactory.getByRequest(this.request);

    const timezoneService = await this.moduleRef.resolve<TimezoneService>(
      TimezoneService,
      contextId,
      { strict: false },
    );

    timezoneService.setTimezone(timezoneHeader);

    return next.handle();
  }
}
