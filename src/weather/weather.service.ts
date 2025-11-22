import { Injectable } from '@nestjs/common';
import { WeatherResponse } from './types/weather-response.type';
import { CacheService } from '../cache/cache.service';
import { CacheKey } from '../constants/enums/cacheKey';

@Injectable()
export class WeatherService {
  private readonly staticWeatherData: Record<string, WeatherResponse> = {
    Kyiv: {
      temperature: 20,
      humidity: 50,
      description: 'Sunny',
    },
    Lviv: {
      temperature: 18,
      humidity: 60,
      description: 'Partly Cloudy',
    },
    Odesa: {
      temperature: 22,
      humidity: 55,
      description: 'Clear',
    },
    Kharkiv: {
      temperature: 19,
      humidity: 45,
      description: 'Sunny',
    },
    Dnipro: {
      temperature: 21,
      humidity: 50,
      description: 'Clear',
    },
    London: {
      temperature: 15,
      humidity: 70,
      description: 'Cloudy',
    },
    Paris: {
      temperature: 17,
      humidity: 65,
      description: 'Partly Cloudy',
    },
    NewYork: {
      temperature: 16,
      humidity: 60,
      description: 'Cloudy',
    },
    Tokyo: {
      temperature: 23,
      humidity: 75,
      description: 'Rainy',
    },
  };

  constructor(private readonly cacheService: CacheService) {}

  async getWeather(city: string): Promise<WeatherResponse> {
    const cacheKey = `${CacheKey.WEATHER}:${city}`;
    const cachedData = await this.cacheService.get(cacheKey);

    if (cachedData) {
      return JSON.parse(cachedData) as WeatherResponse;
    }

    const result: WeatherResponse = this.staticWeatherData[city];

    await this.cacheService.set(cacheKey, JSON.stringify(result));

    return result;
  }
}
