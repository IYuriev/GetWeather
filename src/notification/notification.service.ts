import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { Cron, CronExpression } from '@nestjs/schedule';
import { NotificationFrequency } from './enums/notification-frequency.enum';
import { EmailService } from '../email/email.service';
import { formatWeatherMessage } from '../utils/notification/notification.format';
import { WeatherService } from '../weather/weather.service';
import {
  Subscription,
  Frequency,
} from '../subscription/entities/subscription.entity';

@Injectable()
export class NotificationService {
  private readonly unsubscribeUrl = this.config.get<string>('UNSUBSCRIBE_URL');

  constructor(
    @InjectRepository(Subscription)
    private readonly subscriptionRepository: Repository<Subscription>,
    private readonly emailService: EmailService,
    private readonly weatherService: WeatherService,
    private readonly config: ConfigService,
  ) {}

  @Cron(CronExpression.EVERY_HOUR)
  async notifyHourly() {
    await this.notifySubscribers(NotificationFrequency.HOURLY);
  }

  @Cron(CronExpression.EVERY_DAY_AT_8AM)
  async notifyDaily() {
    await this.notifySubscribers(NotificationFrequency.DAILY);
  }

  private async notifySubscribers(frequency: NotificationFrequency) {
    const subscriptions = await this.subscriptionRepository.find({
      where: { confirmed: true, frequency: frequency as unknown as Frequency },
      relations: ['tokens'],
    });

    for (const sub of subscriptions) {
      const weather = await this.weatherService.getWeather(sub.city);
      const token = sub.tokens[0]?.token;
      const link = `${this.unsubscribeUrl}/${token}`;
      const message = formatWeatherMessage(sub.city, weather, link);

      await this.emailService.sendForecastEmail(sub.email, sub.city, message);
    }
  }
}
