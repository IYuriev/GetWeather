import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { WeatherModule } from './weather/weather.module';
import { SubscriptionModule } from './subscription/subscription.module';
import { EmailModule } from './email/email.module';
import { NotificationModule } from './notification/notification.module';
import { CacheModule } from './cache/cache.module';
import { AppHttpModule } from './app-http/app-http.module';
import { CityModule } from './city/city.module';
import { ScheduleModule } from '@nestjs/schedule';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ScheduleModule.forRoot(),
    DatabaseModule,
    WeatherModule,
    SubscriptionModule,
    EmailModule,
    NotificationModule,
    CacheModule,
    AppHttpModule,
    CityModule,
  ],
})
export class AppModule {}
