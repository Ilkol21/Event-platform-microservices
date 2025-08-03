// import { NestFactory } from '@nestjs/core';
// import { AppModule } from './app.module';
// import { MicroserviceOptions, Transport } from '@nestjs/microservices';
// import * as amqp from 'amqplib';
//
// async function bootstrap() {
//   const app = await NestFactory.createMicroservice<MicroserviceOptions>(
//     AppModule,
//     {
//       transport: Transport.RMQ,
//       options: {
//         urls: [
//           `amqp://${process.env.RABBITMQ_USER}:${process.env.RABBITMQ_PASSWORD}@${process.env.RABBITMQ_HOST}`,
//         ],
//         queue: 'events.common',
//         exchange: 'events.direct',
//         exchangeType: 'direct',
//         queueOptions: {
//           durable: true,
//         },
//         noAck: false,
//       },
//     },
//   );
//
//   await app.listen();
//
//   // Тепер створюємо зв'язки вручну через amqplib
//   const connection = await amqp.connect(
//     `amqp://${process.env.RABBITMQ_USER}:${process.env.RABBITMQ_PASSWORD}@${process.env.RABBITMQ_HOST}`,
//   );
//   const channel = await connection.createChannel();
//
//   const exchange = 'events.direct';
//   const queue = 'events.common';
//   const routingKeys = ['event.created', 'event.updated', 'event.deleted'];
//
//   await channel.assertExchange(exchange, 'direct', { durable: true });
//   await channel.assertQueue(queue, { durable: true });
//
//   for (const routingKey of routingKeys) {
//     await channel.bindQueue(queue, exchange, routingKey);
//   }
//
//   console.log('✅ Bindings created successfully');
//
//   // Не закриваємо connection і channel, щоб вони працювали під час роботи сервісу
// }
//
// bootstrap();

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [
          `amqp://${process.env.RABBITMQ_USER}:${process.env.RABBITMQ_PASSWORD}@${process.env.RABBITMQ_HOST}`,
        ],
        queue: 'events.common',
        exchange: 'events.direct',
        exchangeType: 'direct',
        queueOptions: {
          durable: true,
        },
        noAck: false,
        prefetchCount: 1,
      },
    },
  );

  await app.listen();

  console.log('✅ Microservice started and listening');
}

bootstrap();
