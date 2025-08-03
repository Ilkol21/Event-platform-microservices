// ~/event-platform-microservices/statistics-service/src/app.controller.ts
import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @EventPattern('event.created') // <<-- Слухаємо повідомлення про створення події
  async handleEventCreated(@Payload() data: any) {
    console.log('Received event.created message:', data);
    // Тут буде логіка для обробки створеної події
    // Наприклад: збереження в базу даних статистики
    this.appService.handleEventCreated(data);
  }

  @EventPattern('event.updated') // <<-- Слухаємо повідомлення про оновлення
  async handleEventUpdated(@Payload() data: any) {
    console.log('Received event.updated message:', data);
    this.appService.handleEventUpdated(data);
  }

  @EventPattern('event.deleted') // <<-- Слухаємо повідомлення про видалення
  async handleEventDeleted(@Payload() data: any) {
    console.log('Received event.deleted message:', data);
    this.appService.handleEventDeleted(data);
  }
}
