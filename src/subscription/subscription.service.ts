import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { EmailService } from '../email/email.service';
import { TokenService } from '../token/token.service';
import { Subscription } from './entities/subscription.entity';

@Injectable()
export class SubscriptionService {
  constructor(
    @InjectRepository(Subscription)
    private readonly subscriptionRepository: Repository<Subscription>,
    private readonly tokenService: TokenService,
    private readonly emailService: EmailService,
  ) {}

  async subscribe(dto: CreateSubscriptionDto) {
    const existing = await this.subscriptionRepository.findOne({
      where: {
        email: dto.email,
        city: dto.city,
        frequency: dto.frequency,
      },
    });

    if (existing) {
      throw new ConflictException('Email already subscribed');
    }

    const subscription = this.subscriptionRepository.create({
      email: dto.email,
      city: dto.city,
      frequency: dto.frequency,
      confirmed: false,
    });

    const savedSubscription =
      await this.subscriptionRepository.save(subscription);

    const token = await this.tokenService.createConfirmToken(
      savedSubscription.id,
    );
    await this.emailService.sendEmail(dto.email, token);

    return { message: 'Subscription successful. Confirmation email sent.' };
  }

  async confirm(token: string) {
    const dbToken = await this.tokenService.getValidToken(token);

    const subscription = await this.subscriptionRepository.findOne({
      where: { id: dbToken.subscriptionId },
    });

    if (!subscription) {
      throw new NotFoundException('Subscription not found');
    }

    subscription.confirmed = true;
    await this.subscriptionRepository.save(subscription);

    return { message: 'Subscription confirmed successfully' };
  }

  async unsubscribe(token: string) {
    const dbToken = await this.tokenService.getValidToken(token);

    const result = await this.subscriptionRepository.delete(
      dbToken.subscriptionId,
    );

    if (result.affected === 0) {
      throw new NotFoundException('Subscription not found');
    }

    return { message: 'Unsubscribed successfully' };
  }

  async getConfirmedSubscriptions(): Promise<Subscription[]> {
    return this.subscriptionRepository.find({
      where: { confirmed: true },
      relations: ['tokens'],
    });
  }
}
