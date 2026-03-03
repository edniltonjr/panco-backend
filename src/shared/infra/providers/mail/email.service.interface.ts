export interface EmailService {
  sendMail(
    to: string,
    subject: string,
    content: {
      text?: string;
      html?: string;
    },
    variables?: any,
    path?: string,
  ): Promise<void>;
}
