import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import pino, { Logger, multistream } from 'pino';
import { LoggerService } from './logger.service.interface';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class PinoLoggerService implements LoggerService {
  private readonly pino: Logger;

  constructor(private readonly configService: ConfigService) {
    const isLoggerConsole =
      this.configService.get<boolean>('LOGGER_CONSOLE') === true;

    const logToFile = this.configService.get<string>('LOG_TO_FILE') === 'true';

    const streams: pino.StreamEntry[] = [];
    let logDir: string | undefined;

    if (logToFile) {
      logDir = path.resolve(process.cwd(), 'logs');
      if (!fs.existsSync(logDir)) {
        fs.mkdirSync(logDir, { recursive: true });
      }
      streams.push({
        level: 'info',
        stream: fs.createWriteStream(`${logDir}/app.log`, { flags: 'a' }),
      });
    }

    if (!isLoggerConsole) {
      streams.push({
        level: 'debug',
        stream: pino.transport({
          target: 'pino-pretty',
          options: {
            colorize: true,
            singleLine: true,
            levelFirst: true,
            translateTime: 'SYS:dd-mm-yyyy HH:MM:ss',
          },
        }),
      });
    }

    this.pino = pino(
      {
        level: isLoggerConsole ? 'info' : 'debug',
      },
      multistream(streams),
    );

    this.pino.info(
      `Logger inicializado. Produção: ${isLoggerConsole}, Log em ficheiro: ${logToFile}`,
    );
  }

  log(message: any, context?: string): void {
    this.pino.info({ context }, message);
  }

  error(message: any, trace?: string, context?: string): void {
    this.pino.error({ context, trace }, message);
  }

  warn(message: any, context?: string): void {
    this.pino.warn({ context }, message);
  }

  debug(message: any, context?: string): void {
    this.pino.debug({ context }, message);
  }
}
