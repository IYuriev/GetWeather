import { BadRequestException, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

export type Token = {
  id: number;
  token: string;
  subscriptionId: number;
  createdAt: Date;
};

@Injectable()
export class TokenService {
  private tokens: Map<string, Token> = new Map();
  private nextTokenId: number = 1;

  constructor() {}

  async createConfirmToken(subscriptionId: number): Promise<string> {
    const token = randomUUID();
    const tokenId = this.nextTokenId++;

    const tokenData: Token = {
      id: tokenId,
      token,
      subscriptionId,
      createdAt: new Date(),
    };

    this.tokens.set(token, tokenData);
    return token;
  }

  async getValidToken(token: string): Promise<Token> {
    const dbToken = this.tokens.get(token);

    if (!dbToken) {
      throw new BadRequestException('Invalid token');
    }

    return dbToken;
  }

  async getTokenBySubscriptionId(
    subscriptionId: number,
  ): Promise<string | null> {
    for (const tokenData of this.tokens.values()) {
      if (tokenData.subscriptionId === subscriptionId) {
        return tokenData.token;
      }
    }
    return null;
  }
}
