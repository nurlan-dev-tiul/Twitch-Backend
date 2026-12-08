import { NestFactory } from '@nestjs/core';
import { CoreModule } from './core/core.module.js';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import { RedisStore } from 'connect-redis';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { StringValue, ms } from './shared/utils/ms.utils.js';
import { parseBoolean } from './shared/utils/parse-boolean.util.js';
import { RedisService } from './core/redis/redis.service.js';

async function bootstrap() {
  const app = await NestFactory.create(CoreModule);

  // Получаем все переменные из env
  const config = app.get(ConfigService);
  
  const redis = app.get(RedisService)

  // Получаем секретный код из env для куки
  app.use(cookieParser(config.getOrThrow<string>('COOKIE_SECRET')));

  
  // Настройки Сессии Получаем секретный код из env для сессии
  app.use(
    session({
      secret: config.getOrThrow<string>('SESSION_SECRET'),
      name: config.getOrThrow<string>('SESSION_NAME'),
      resave: false,
      saveUninitialized: false,
      cookie: {
        domain: config.getOrThrow<string>('SESSION_DOMAIN'),
        maxAge: ms(config.getOrThrow<StringValue>('SESSION_MAX_AGE'),),
        httpOnly: parseBoolean(config.getOrThrow<string>('SESSION_HTTP_ONLY')),
        secure: parseBoolean(config.getOrThrow<string>('SESSION_SECURE')),
        sameSite: 'lax'
      },

      // Все сессии мы будем харинть в Redis
      store: new RedisStore({
        client: redis,
        prefix: config.getOrThrow<string>('SESSION_FOLDER'),
      })
    })
  )

  // Если у нас стоит number а с запроса пришла строка к примеру '123' 
  // он автомат преобразует в число перед тем как запрос придет в контроллер
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true
    })
  )

  // Настройки Cors
  app.enableCors({
    origin: config.getOrThrow<string>('ALLOWED_ORIGIN'),
    credentials: true,
    exposedHeaders: ['set-cookie']
  })

  await app.listen(config.getOrThrow<number>('APP_PORT'));
}
await bootstrap();
