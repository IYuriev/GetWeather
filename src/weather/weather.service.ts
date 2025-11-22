import { Injectable } from '@nestjs/common';
import { WeatherResponse } from './types/weather-response.type';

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

  constructor() {}

  getWeather(city: string): WeatherResponse {
    return this.staticWeatherData[city];
  }
}
