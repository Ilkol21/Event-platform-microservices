<?php

namespace App\Services;

use PhpAmqpLib\Connection\AMQPStreamConnection;
use PhpAmqpLib\Message\AMQPMessage;
use Illuminate\Support\Facades\Log;

class RabbitMQService
{
    protected ?AMQPStreamConnection $connection = null;
    protected $channel = null;

    public function __construct()
    {
        try {
            $this->connection = new AMQPStreamConnection(
                config('queue.connections.rabbitmq.host'),
                config('queue.connections.rabbitmq.port'),
                config('queue.connections.rabbitmq.user'),
                config('queue.connections.rabbitmq.password')
            );
            $this->channel = $this->connection->channel();
        } catch (\Exception $e) {
            Log::error('RabbitMQ connection failed: ' . $e->getMessage());
            $this->connection = null;
            $this->channel = null;
        }
    }

    public function publish(string $message, string $routingKey, string $exchange = 'events.direct')
{
    if (!$this->channel) {
        Log::error('RabbitMQ publish failed: Channel is not open.');
        return;
    }

    try {
        $this->channel->exchange_declare($exchange, 'direct', false, true, false);

        // ⛔ НЕ створюй queue тут — NestJS сам її створить
        // $this->channel->queue_declare(...); <-- Видалити
        // $this->channel->queue_bind(...);    <-- Видалити

        $msg = new AMQPMessage($message, ['content_type' => 'application/json']);
        $this->channel->basic_publish($msg, $exchange, $routingKey);
	Log::info("✅ RabbitMQ: Sent message to routingKey={$routingKey}, message={$message}");


        Log::info("✅ RabbitMQ: Sent message to exchange={$exchange}, routingKey={$routingKey}");
    } catch (\Exception $e) {
        Log::error('❌ RabbitMQ publish failed: ' . $e->getMessage());
    }
}


    public function __destruct()
    {
        if ($this->channel) {
            $this->channel->close();
        }
        if ($this->connection) {
            $this->connection->close();
        }
    }
}
