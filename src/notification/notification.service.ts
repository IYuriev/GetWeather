import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { NotificationFrequency } from '../constants/enums/subscription';
import { EmailService } from '../email/email.service';
import { SubscriptionService } from '../subscription/subscription.service';
import { TokenService } from '../token/token.service';
import { formatWeatherMessage } from '../utils/notification/notification.format';
import { WeatherService } from '../weather/weather.service';
import { SubscriptionFrequency } from '../subscription/types/subscription.type';

@Injectable()
export class NotificationService {
  private readonly unsubscribeUrl: string =
    'http://localhost:3000/api/subscriptions/unsubscribe';

  constructor(
    private readonly subscriptionService: SubscriptionService,
    private readonly tokenService: TokenService,
    private readonly emailService: EmailService,
    private readonly weatherService: WeatherService,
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
    const subscriptions = this.subscriptionService.getConfirmedSubscriptions();
    const filteredSubscriptions = subscriptions.filter(
      (sub) =>
        sub.frequency ===
        (frequency === NotificationFrequency.HOURLY
          ? SubscriptionFrequency.HOURLY
          : SubscriptionFrequency.DAILY),
    );

    for (const sub of filteredSubscriptions) {
      const weather = await this.weatherService.getWeather(sub.city);
      const token = await this.getTokenForSubscription(sub.id);
      const link = token ? `${this.unsubscribeUrl}/${token}` : '';
      const message = formatWeatherMessage(sub.city, weather, link);

      await this.emailService.sendForecastEmail(sub.email, sub.city, message);
    }
  }

  private async getTokenForSubscription(
    subscriptionId: number,
  ): Promise<string | null> {
    return await this.tokenService.getTokenBySubscriptionId(subscriptionId);
  }
}
