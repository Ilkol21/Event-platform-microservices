// frontend/src/app/register/page.tsx
"use client";

import { useState } from 'react';
import { usersApi } from '@/lib/api';
import { useRouter } from 'next/navigation'; // Для перенаправлення
import axios from 'axios';

export default function RegisterPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await usersApi.post('/users/register', { email, password });
            setMessage('Реєстрація успішна! Тепер ви можете увійти.');
            // Можна автоматично перенаправити на сторінку логіну
            router.push('/login');
        } catch (error: unknown) { // <<-- Змінено 'any' на 'unknown'
            if (axios.isAxiosError(error)) { // <<-- Перевірка, чи це помилка Axios
                setMessage(`Помилка реєстрації: ${error.response?.data?.message || error.message}`);
            } else {
                setMessage(`Сталася невідома помилка: ${String(error)}`);
            }
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
            <h1>Реєстрація</h1>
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
                <button type="submit" style={{ padding: '10px 15px', backgroundColor: 'blue', color: 'white', border: 'none', cursor: 'pointer' }}>
                    Зареєструватись
                </button>
            </form>
            {message && <p style={{ marginTop: '10px', color: message.includes('Помилка') ? 'red' : 'green' }}>{message}</p>}
            <p style={{ marginTop: '20px' }}>
                Вже є акаунт? <a href="/login">Увійти</a>
            </p>
        </div>
    );
}