import { Module } from '@nestjs/common';
import { WeatherService } from './weather.service';
import { WeatherController } from './weather.controller';
import { CacheService } from 'src/cache/cache.service';
import { AppHttpService } from 'src/app-http/app-http.service';
import { CityService } from 'src/city/city.service';

@Module({
  controllers: [WeatherController],
  providers: [WeatherService, AppHttpService, CacheService, CityService],
})
export class WeatherModule {}
