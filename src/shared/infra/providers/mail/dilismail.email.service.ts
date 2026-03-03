import { HttpService } from '@nestjs/axios';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
// Importamos 'isAxiosError' para o tratamento seguro de erros.
import { isAxiosError } from 'axios';
import { firstValueFrom } from 'rxjs';
import { EmailService } from './email.service.interface';

@Injectable()
export class DilisEmailService implements EmailService {
  private readonly token: string;
  private readonly apiUrl: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly httpService: HttpService,
  ) {
    this.token = this.configService.get<string>('DILIS_MAIL_TOKEN');
    this.apiUrl = this.configService.get<string>('DILIS_MAIL_URL');

    if (!this.token || !this.apiUrl) {
      throw new Error('As credenciais da API de e-mail não foram definidas.');
    }
  }

  async sendMail(
    to: string,
    subject: string,
    content: { text?: string; html?: string },
    variables?: Record<string, any>,
    path?: string,
  ): Promise<void> {
    try {
      await firstValueFrom(
        this.httpService.post(
          `${this.apiUrl}/sendMail`,
          {
            to,
            subject,
            content,
            variables,
            path,
          },
          {
            headers: {
              'x-api-token': this.token,
            },
          },
        ),
      );
    } catch (error) {
      if (isAxiosError(error)) {
        console.error(
          'Erro ao enviar e-mail (Axios):',
          error.response?.data || error.message,
        );
      } else if (error instanceof Error) {
        console.error('Erro ao enviar e-mail (Geral):', error.message);
      } else {
        console.error('Erro desconhecido ao enviar e-mail:', error);
      }
      throw new InternalServerErrorException('Falha ao enviar o e-mail.');
    }
  }
}
