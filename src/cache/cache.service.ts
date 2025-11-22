import { Injectable } from '@nestjs/common';

type CacheEntry = {
  value: string;
  expiresAt: number;
};

@Injectable()
export class CacheService {
  private cache: Map<string, CacheEntry> = new Map();
  private readonly DEFAULT_TTL = 300;

  constructor() {}

  async set(key: string, value: string, ttl?: number): Promise<void> {
    const expiresAt = Date.now() + (ttl || this.DEFAULT_TTL) * 1000;
    this.cache.set(key, { value, expiresAt });
  }

  async get(key: string): Promise<string | null> {
    const entry = this.cache.get(key);

    if (!entry) {
      return null;
    }

    if (entry.expiresAt < Date.now()) {
      this.cache.delete(key);
      return null;
    }

    return entry.value;
  }
}
