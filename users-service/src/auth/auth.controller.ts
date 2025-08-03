// src/auth/auth.controller.ts
import { Controller, Post, Request, UseGuards, Get } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport'; // Імпорт AuthGuard
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  // Ендпоінт для входу
  @UseGuards(AuthGuard('local')) // Використовуємо локальну стратегію для перевірки логіну/пароля
  @Post('login')
  async login(@Request() req) {
    return this.authService.login(req.user); // Генеруємо JWT для автентифікованого користувача
  }

  // Приклад захищеного ендпоінту
  @UseGuards(AuthGuard('jwt')) // Використовуємо JWT-стратегію для захисту
  @Get('profile')
  getProfile(@Request() req) {
    return req.user; // Повертаємо дані користувача з JWT payload
  }
}
