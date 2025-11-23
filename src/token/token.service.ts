import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { randomUUID } from 'crypto';
import { Token } from './entities/token.entity';

@Injectable()
export class TokenService {
  constructor(
    @InjectRepository(Token)
    private readonly tokenRepository: Repository<Token>,
  ) {}

  async createConfirmToken(subscriptionId: number): Promise<string> {
    const token = randomUUID();

    const tokenEntity = this.tokenRepository.create({
      token,
      subscriptionId,
    });

    await this.tokenRepository.save(tokenEntity);
    return token;
  }

  async getValidToken(token: string): Promise<Token> {
    const dbToken = await this.tokenRepository.findOne({
      where: { token },
    });

    if (!dbToken) {
      throw new BadRequestException('Invalid token');
    }

    return dbToken;
  }

  async getTokenBySubscriptionId(
    subscriptionId: number,
  ): Promise<string | null> {
    const tokenEntity = await this.tokenRepository.findOne({
      where: { subscriptionId },
    });

    return tokenEntity?.token || null;
  }
}
