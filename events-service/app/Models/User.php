<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Tymon\JWTAuth\Contracts\JWTSubject; // Імпортуємо інтерфейс

class User extends Authenticatable implements JWTSubject
{
    // Ці поля є мінімально необхідними для JWTSubject
    protected $fillable = ['id', 'email', 'role']; // Вказуємо поля, які очікуємо з JWT Payload

    // Поля, які не повинні відображатися при серіалізації
    protected $hidden = [
        'password', // Хоча ми його не зберігаємо, це для сумісності
        'remember_token',
    ];

    // Вказуємо, що Primary Key є UUID і не є автоінкрементуючим
    protected $keyType = 'string';
    public $incrementing = false;
    protected $primaryKey = 'id';

    /**
     * Get the identifier that will be stored in the subject claim of the JWT.
     *
     * @return mixed
     */
    public function getJWTIdentifier()
    {
        return $this->getKey(); // Повертає ID користувача
    }

    /**
     * Return a key value array, containing any custom claims to be added to the JWT.
     *
     * @return array
     */
    public function getJWTCustomClaims()
    {
        return [
            'email' => $this->email,
            'role' => $this->role,
            // Додайте будь-які інші дані, які ви передаєте з Users Service JWT
        ];
    }
}
