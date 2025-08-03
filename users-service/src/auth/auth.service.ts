// src/auth/auth.service.ts
import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service'; // Імпортуємо UsersService
import { JwtService } from '@nestjs/jwt'; // Імпортуємо JwtService
import * as bcrypt from 'bcrypt'; // Для порівняння паролів

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // Метод для перевірки облікових даних користувача
  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findOneByEmail(email);
    if (user && (await bcrypt.compare(pass, user.password))) {
      // Якщо пароль співпадає, повертаємо об'єкт користувача без пароля
      const { password, ...result } = user;
      return result;
    }
    return null; // Користувача не знайдено або пароль невірний
  }

  // Метод для входу та генерації JWT
  async login(user: any) {
    const payload = { email: user.email, sub: user.id, role: user.role }; // Дані, які будуть у JWT
    return {
      access_token: this.jwtService.sign(payload), // Генерація токена
    };
  }
}
