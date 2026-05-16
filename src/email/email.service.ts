import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService) {

    const host = this.configService.get<string>('SMTP_HOST');
    const port = Number(this.configService.get<string>('SMTP_PORT'));
    const user = this.configService.get<string>('SMTP_USERNAME');
    const pass = this.configService.get<string>('SMTP_PASSWORD');

    console.log('SMTP DEBUG:', { host, port, user });

    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure: true,

      auth: {
        user,
        pass,
      },
    });
  }

  async sendEmail(to: string, subject: string, message: string) {
    await this.transporter.sendMail({
      from: this.configService.get<string>('SMTP_FROM'),
      to,
      subject,
      html: message,
    });

    console.log('📧 Email sent successfully');
  }
}