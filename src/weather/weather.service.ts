import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppHttpService } from '../app-http/app-http.service';
import { CacheService } from '../cache/cache.service';
import { CacheKey } from '../cache/enums/cache-key.enum';
import { WeatherApiEndpoint } from './enums/weather-api-endpoint.enum';
import { WeatherResponse } from './types/weather-response.type';
import { WeatherData } from './types/weather-data.type';

@Injectable()
export class WeatherService {
  private readonly API_KEY: string;
  private readonly WEATHER_API_URL: string;

  constructor(
    private readonly appHttpService: AppHttpService,
    private readonly config: ConfigService,
    private readonly cacheService: CacheService,
  ) {
    this.API_KEY = this.config.get<string>('API_KEY', '');
    this.WEATHER_API_URL = this.config.get<string>('WEATHER_API_URL', '');
  }

  async getWeather(city: string): Promise<WeatherResponse> {
    const cacheKey = `${CacheKey.WEATHER}:${city}`;
    const cachedData = await this.cacheService.get(cacheKey);
    if (cachedData) return JSON.parse(cachedData) as WeatherResponse;

    const url = `${this.WEATHER_API_URL}${WeatherApiEndpoint.CURRENT}?key=${this.API_KEY}&q=${city}&aqi=yes`;
    const data = await this.appHttpService.get<WeatherData>(url);
    const result = {
      temperature: data.current.temp_c,
      humidity: data.current.humidity,
      description: data.current.condition.text,
    };

    await this.cacheService.set(cacheKey, JSON.stringify(result));
    return result;
  }
}
