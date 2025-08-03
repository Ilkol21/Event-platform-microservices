// frontend/src/app/login/page.tsx
"use client";

import { useState } from 'react';
import { usersApi } from '@/lib/api';
import { useRouter } from 'next/navigation';
import axios from "axios";

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await usersApi.post('/auth/login', { email, password });
            const { access_token } = response.data;
            // Зберігаємо токен у локальному сховищі або контексті (для простоти використовуємо localStorage)
            localStorage.setItem('accessToken', access_token);
            setMessage('Вхід успішний! Перенаправлення...');
            router.push('/dashboard'); // Перенаправляємо на сторінку з подіями
        } catch (error: unknown) { // Змінено 'any' на 'unknown'
            if (axios.isAxiosError(error)) { // Перевірка, чи це помилка Axios
                setMessage(`Помилка входу: ${error.response?.data?.message || JSON.stringify(error.response?.data?.errors) || error.message}`); // Змінено текст повідомлення для логіну
            } else {
                setMessage(`Сталася невідома помилка: ${String(error)}`);
            }
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
            <h1>Вхід</h1>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="password">Пароль:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                <button type="submit" style={{ padding: '10px 15px', backgroundColor: 'green', color: 'white', border: 'none', cursor: 'pointer' }}>
                    Увійти
                </button>
            </form>
            {message && <p style={{ marginTop: '10px', color: message.includes('Помилка') ? 'red' : 'green' }}>{message}</p>}
            <p style={{ marginTop: '20px' }}>
                Немає акаунту? <a href="/register">Зареєструватись</a>
            </p>
        </div>
    );
}