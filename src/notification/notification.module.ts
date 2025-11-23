import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationService } from './notification.service';
import { EmailService } from 'src/email/email.service';
import { WeatherService } from 'src/weather/weather.service';
import { AppHttpModule } from 'src/app-http/app-http.module';
import { CacheModule } from 'src/cache/cache.module';
import { CityModule } from 'src/city/city.module';
import { Subscription } from 'src/subscription/entities/subscription.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Subscription]),
    AppHttpModule,
    CacheModule,
    CityModule,
  ],
  exports: [NotificationService],
  providers: [NotificationService, EmailService, WeatherService],
})
export class NotificationModule {}
