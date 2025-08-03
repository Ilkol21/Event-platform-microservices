<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;
use Tymon\JWTAuth\Facades\JWTAuth;
use App\Services\RabbitMQService;

class EventController extends Controller
{
    // Конструктор видалено, RabbitMQService буде створюватися вручну

    public function index()
    {
        return response()->json(Event::orderBy('start_time')->get());
    }

    public function store(Request $request)
    {
        $user = JWTAuth::parseToken()->authenticate();

        if (!$user || !isset($user->id)) {
            return response()->json(['message' => 'Unauthorized: User not found in token.'], 401);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'location' => 'nullable|string|max:255',
            'start_time' => 'required|date_format:Y-m-d H:i:s|after_or_equal:now',
            'end_time' => 'nullable|date_format:Y-m-d H:i:s|after:start_time',
            'price' => 'nullable|numeric|min:0',
            'status' => ['nullable', 'string', Rule::in(['draft', 'active', 'cancelled', 'completed'])],
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $eventData = $request->all();
        $eventData['organizer_id'] = $user->id;

        $event = Event::create($eventData); // <<-- ВИПРАВЛЕНО! Використовуємо $eventData!

        // Створення RabbitMQService тільки тут
        try {
    $rabbitMQService = new RabbitMQService();
    $rabbitMQService->publish(
        json_encode([
            'pattern' => 'event.created',  // <-- ось сюди саме pattern, не type
            'data' => $event->toArray(),
        ]),
        'event.created'
    );
} catch (\Exception $e) {
    \Log::error('RabbitMQ publish failed on event creation: ' . $e->getMessage());
}

        return response()->json($event, 201);
    }

    public function update(Request $request, Event $event)
    {
        $user = JWTAuth::parseToken()->authenticate();

        if ($event->organizer_id !== $user->id) {
            return response()->json(['message' => 'Forbidden: You are not the organizer of this event.'], 403);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'location' => 'nullable|string|max:255',
            'start_time' => 'sometimes|required|date_format:Y-m-d H:i:s|after_or_equal:now',
            'end_time' => 'nullable|date_format:Y-m-d H:i:s|after:start_time',
            'price' => 'nullable|numeric|min:0',
            'status' => ['nullable', 'string', Rule::in(['draft', 'active', 'cancelled', 'completed'])],
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $eventData = $request->all();
        unset($eventData['organizer_id']);

        $event->update($eventData);

        try {
    $rabbitMQService = new RabbitMQService();
    $rabbitMQService->publish(
        json_encode([
            'pattern' => 'event.updated',
            'data' => $event->toArray(),
        ]),
        'event.updated'
    );
} catch (\Exception $e) {
    \Log::error('RabbitMQ publish failed on event update: ' . $e->getMessage());
}

        return response()->json($event);
    }

    public function destroy(Event $event)
    {
        $user = JWTAuth::parseToken()->authenticate();

        if ($event->organizer_id !== $user->id) {
            return response()->json(['message' => 'Forbidden: You are not the organizer of this event.'], 403);
        }

        $event->delete();

        try {
    $rabbitMQService = new RabbitMQService();
    $rabbitMQService->publish(
        json_encode([
            'pattern' => 'event.deleted',
            'data' => ['id' => $event->id],
        ]),
        'event.deleted'
    );
} catch (\Exception $e) {
    \Log::error('RabbitMQ publish failed on event delete: ' . $e->getMessage());
}

        return response()->json(null, 204);
    }
}
