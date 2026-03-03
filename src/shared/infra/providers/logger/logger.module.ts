import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PinoLoggerService } from './pino.logger.service';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: 'LoggerService',
      useClass: PinoLoggerService,
    },
  ],
  exports: ['LoggerService'],
})
export class LoggerModule {}
