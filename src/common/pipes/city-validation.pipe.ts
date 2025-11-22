import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class CityValidationPipe implements PipeTransform {
  private readonly validCities = [
    'Kyiv',
    'Lviv',
    'Odesa',
    'Kharkiv',
    'Dnipro',
    'London',
    'Paris',
    'NewYork',
    'Tokyo',
  ];

  transform(value: any): any {
    if (!value) {
      throw new BadRequestException('City is required');
    }

    const city = typeof value === 'string' ? value : value.city;

    if (!city) {
      throw new BadRequestException('City is required');
    }

    const normalizedCity = city.trim();

    if (!normalizedCity) {
      throw new BadRequestException('City cannot be empty');
    }

    const isValidCity = this.validCities.some(
      (validCity) => validCity.toLowerCase() === normalizedCity.toLowerCase(),
    );

    if (!isValidCity) {
      throw new BadRequestException(
        `City "${normalizedCity}" is not supported. Valid cities: ${this.validCities.join(', ')}`,
      );
    }

    if (typeof value === 'string') {
      return normalizedCity;
    }

    return {
      ...value,
      city: normalizedCity,
    };
  }
}
