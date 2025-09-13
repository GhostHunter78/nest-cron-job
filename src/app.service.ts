import { Injectable } from '@nestjs/common';
import { MailService } from './mail/mail.service';
import { Timeout } from '@nestjs/schedule';

@Injectable()
export class AppService {
  constructor(private mailService: MailService) {}

  @Timeout(5000)
  async sendStartupEmail() {
    await this.mailService.sendMail(
      'lukatalakvadze@gmail.com',
      'Test Email',
      'This email was sent 5 seconds after project start!',
    );
  }
}
