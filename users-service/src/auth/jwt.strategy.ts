// src/auth/jwt.strategy.ts
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config'; // Імпортуємо ConfigService

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  // 'jwt' - назва стратегії
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // Очікуємо JWT у заголовку 'Authorization: Bearer <token>'
      ignoreExpiration: false, // Не ігноруємо термін дії токена
      secretOrKey: configService.get<string>(
        'JWT_SECRET',
        'yourSuperSecretKey',
      ), // Той самий секретний ключ
    });
  }

  // Метод, який витягує payload з JWT і робить його доступним у request об'єкті
  async validate(payload: any) {
    return { userId: payload.sub, email: payload.email, role: payload.role };
  }
}
