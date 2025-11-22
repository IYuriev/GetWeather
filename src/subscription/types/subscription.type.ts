export enum SubscriptionFrequency {
  HOURLY = 'hourly',
  DAILY = 'daily',
}

export type Subscription = {
  id: number;
  email: string;
  city: string;
  frequency: SubscriptionFrequency;
  confirmed: boolean;
  createdAt: Date;
  updatedAt?: Date;
};

export type CreateSubscriptionDto = {
  email: string;
  city: string;
  frequency: SubscriptionFrequency;
};

export type ConfirmSubscriptionDto = {
  token: string;
};
