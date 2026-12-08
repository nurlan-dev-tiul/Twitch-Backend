import { ConfigModule, ConfigService } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module.js';
import { IS_DEV_ENV } from '../shared/utils/is-dev.util.js';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver } from '@nestjs/apollo';
import { getGraphQlConfig } from './config/graphql.config.js';
import { RedisModule } from './redis/redis.module.js';
import { AccountModule } from '../modules/auth/account/account.module.js';

@Module({
  imports: [
    // Конфиг для работы с файлом env
    ConfigModule.forRoot({
      ignoreEnvFile: !IS_DEV_ENV, // игнорировать env файл если уже в продакшене
      isGlobal: true
    }),
    // Настройка GraphQL и подключение
    GraphQLModule.forRootAsync({
      driver: ApolloDriver,
      imports: [ConfigModule],
      useFactory: getGraphQlConfig,
      inject: [ConfigService]
    }),
    // Настройка Prisma и подключение
    PrismaModule,
    RedisModule,
    AccountModule
  ],

})
export class CoreModule {}
