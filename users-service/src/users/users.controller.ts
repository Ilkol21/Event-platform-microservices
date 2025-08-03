// src/users/users.controller.ts
import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  Request,
} from '@nestjs/common';
import { UsersService } from './users.service';

// DTO для реєстрації
class CreateUserDto {
  email: string;
  password: string;
}

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  async register(@Body() createUserDto: CreateUserDto) {
    // Тут буде логіка реєстрації, поки що просто створимо користувача
    const user = await this.usersService.create(
      createUserDto.email,
      createUserDto.password,
    );
    // У реальному додатку не повертайте хешований пароль!
    const { password, ...result } = user; // Видаляємо пароль з об'єкта для відповіді
    return result;
  }

  // Пізніше тут буде логіка для логіну та отримання профілю
}
