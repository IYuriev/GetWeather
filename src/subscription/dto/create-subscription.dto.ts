import { IsEmail, IsEnum, IsString, IsNotEmpty } from 'class-validator';
import { SubscriptionFrequency } from '../types/subscription.type';

export class CreateSubscriptionDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  city: string;

  @IsEnum(SubscriptionFrequency)
  @IsNotEmpty()
  frequency: SubscriptionFrequency;
}
