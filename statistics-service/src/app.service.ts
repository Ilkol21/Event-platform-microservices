// ~/event-platform-microservices/statistics-service/src/app.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  handleEventCreated(data: any) {
    console.log('Processing created event:', data);
  }

  handleEventUpdated(data: any) {
    console.log('Processing updated event:', data);
  }

  handleEventDeleted(data: any) {
    console.log('Processing deleted event:', data);
  }
}