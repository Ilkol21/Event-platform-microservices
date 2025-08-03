import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // Додайте цей імпорт
import { User } from './user.entity'; // Додайте цей імпорт
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  imports: [TypeOrmModule.forFeature([User])], // Реєструємо сутність User для цього модуля
  providers: [UsersService],
  controllers: [UsersController],
  exports: [UsersService], // Експортуємо UsersService, якщо інші модулі будуть його використовувати
})
export class UsersModule {}
