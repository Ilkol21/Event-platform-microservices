<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('events', function (Blueprint $table) {
            $table->uuid('id')->primary(); // Використовуємо UUID як Primary Key
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('location')->nullable();
            $table->dateTime('start_time');
            $table->dateTime('end_time')->nullable();
            $table->decimal('price', 8, 2)->nullable()->default(0.00); // Ціна квитка
            $table->string('status')->default('draft'); // draft, active, cancelled, completed
            $table->uuid('organizer_id'); // ID організатора (користувача з Users Service)
            $table->timestamps(); // created_at і updated_at

            // Додаємо індекс для organizer_id
            $table->index('organizer_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('events');
    }
};

