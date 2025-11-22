import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { NotificationService } from './notification.service';
import { EmailModule } from '../email/email.module';
import { WeatherModule } from '../weather/weather.module';
import { SubscriptionModule } from '../subscription/subscription.module';
import { TokenModule } from '../token/token.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    EmailModule,
    WeatherModule,
    SubscriptionModule,
    TokenModule,
  ],
  exports: [NotificationService],
  providers: [NotificationService],
})
export class NotificationModule {}
