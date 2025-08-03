// src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module'; // Імпорт UsersModule
import { PassportModule } from '@nestjs/passport'; // Імпорт PassportModule
import { JwtModule } from '@nestjs/jwt'; // Імпорт JwtModule
import { ConfigModule, ConfigService } from '@nestjs/config'; // Імпорт ConfigModule та ConfigService
import { LocalStrategy } from './local.strategy'; // Створимо пізніше
import { JwtStrategy } from './jwt.strategy'; // Створимо пізніше
import { AuthService } from './auth.service';

@Module({
  imports: [
    UsersModule, // UsersModule потрібен для перевірки користувачів
    PassportModule, // Модуль для Passport.js
    JwtModule.registerAsync({
      // Асинхронна реєстрація JwtModule
      imports: [ConfigModule], // Залежить від ConfigModule
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET', 'yourSuperSecretKey'), // Секретний ключ для підпису JWT
        signOptions: { expiresIn: '60m' }, // Токен діє 60 хвилин
      }),
      inject: [ConfigService], // Інжектуємо ConfigService
    }),
    ConfigModule, // Забезпечуємо доступ до змінних оточення
  ],
  providers: [AuthService, LocalStrategy, JwtStrategy], // LocalStrategy та JwtStrategy будуть нашими стратегіями автентифікації
  controllers: [AuthController],
  exports: [AuthService], // Експортуємо AuthService, якщо він буде потрібен іншим модулям
})
export class AuthModule {}
