import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Redis } from 'ioredis';

@Injectable()
export class RedisService extends Redis implements OnModuleDestroy {
  constructor(private readonly configService: ConfigService) {
    // Получаем REDIS_URI из .env, если его нет — выбросится ошибка
    super(configService.getOrThrow<string>('REDIS_URI'));
  }

  async onModuleDestroy() {
    // Корректно разрываем соединение с Redis при выключении NestJS приложения
    await this.quit();
  }
}