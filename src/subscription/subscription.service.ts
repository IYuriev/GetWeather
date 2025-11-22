import { ConflictException, Injectable } from '@nestjs/common';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { EmailService } from '../email/email.service';
import { TokenService } from '../token/token.service';
import { Subscription } from './types/subscription.type';

@Injectable()
export class SubscriptionService {
  private subscriptions: Map<number, Subscription> = new Map();
  private nextSubscriptionId: number = 1;

  constructor(
    private readonly tokenService: TokenService,
    private readonly emailService: EmailService,
  ) {}

  async subscribe(dto: CreateSubscriptionDto) {
    const existing = Array.from(this.subscriptions.values()).find(
      (sub) =>
        sub.email === dto.email &&
        sub.city === dto.city &&
        sub.frequency === dto.frequency,
    );

    if (existing) {
      throw new ConflictException('Email already subscribed');
    }

    const subscription: Subscription = {
      id: this.nextSubscriptionId++,
      email: dto.email,
      city: dto.city,
      frequency: dto.frequency,
      confirmed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.subscriptions.set(subscription.id, subscription);

    const token = await this.tokenService.createConfirmToken(subscription.id);
    await this.emailService.sendEmail(dto.email, token);

    return { message: 'Subscription successful. Confirmation email sent.' };
  }

  async confirm(token: string) {
    const dbToken = await this.tokenService.getValidToken(token);

    const subscription = this.subscriptions.get(dbToken.subscriptionId);
    if (!subscription) {
      throw new Error('Subscription not found');
    }

    subscription.confirmed = true;
    subscription.updatedAt = new Date();
    this.subscriptions.set(subscription.id, subscription);

    return { message: 'Subscription confirmed successfully' };
  }

  async unsubscribe(token: string) {
    const dbToken = await this.tokenService.getValidToken(token);

    this.subscriptions.delete(dbToken.subscriptionId);

    return { message: 'Unsubscribed successfully' };
  }

  getConfirmedSubscriptions(): Subscription[] {
    return Array.from(this.subscriptions.values()).filter(
      (sub) => sub.confirmed === true,
    );
  }
}
