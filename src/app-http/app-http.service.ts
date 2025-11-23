import { Injectable, HttpException, HttpStatus } from '@nestjs/common';

@Injectable()
export class AppHttpService {
  constructor() {}

  async get<T = unknown>(url: string): Promise<T> {
    const res = await fetch(url);

    if (!res.ok) {
      throw new HttpException(
        `${res.status} ${res.statusText}`,
        res.status as HttpStatus,
      );
    }

    return (await res.json()) as T;
  }
}
