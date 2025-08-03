// frontend/src/app/dashboard/page.tsx
"use client";

import { useEffect, useState } from 'react';
import { eventsApi } from '@/lib/api';
import { useRouter } from 'next/navigation';
import axios from 'axios';

interface Event {
    id: string;
    title: string;
    description: string | null;
    location: string | null;
    start_time: string;
    end_time: string | null;
    price: number | null;
    status: string | null;
    organizer_id: string;
    created_at: string;
    updated_at: string;
}

export default function DashboardPage() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState(''); // <<-- Додайте стан для повідомлень
    const router = useRouter();

    useEffect(() => {
        const fetchEvents = async () => {
            const token = localStorage.getItem('accessToken');
            if (!token) {
                router.push('/login');
                return;
            }

            try {
                eventsApi.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                const response = await eventsApi.get('/events');
                setEvents(response.data);
            } catch (err: unknown) {
                if (axios.isAxiosError(err)) {
                    if (err.response?.status === 401 || err.response?.status === 403) {
                        setError('Доступ заборонено. Будь ласка, увійдіть знову.');
                        localStorage.removeItem('accessToken');
                        router.push('/login');
                    } else {
                        setError(`Помилка завантаження подій: ${err.response?.data?.message || err.message}`);
                    }
                } else {
                    setError(`Сталася невідома помилка: ${String(err)}`);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem('accessToken');
        router.push('/login');
    };

    // <<-- НОВА ФУНКЦІЯ ДЛЯ ВИДАЛЕННЯ
    const handleDelete = async (eventId: string) => {
        const token = localStorage.getItem('accessToken');
        if (!token) {
            router.push('/login');
            return;
        }

        if (!window.confirm('Ви впевнені, що хочете видалити цю подію?')) {
            return;
        }

        try {
            eventsApi.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            await eventsApi.delete(`/events/${eventId}`);
            setMessage('Подію успішно видалено!');
            setEvents(events.filter(event => event.id !== eventId));
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                setError(`Помилка видалення події: ${err.response?.data?.message || err.message}`);
            } else {
                setError(`Сталася невідома помилка: ${String(err)}`);
            }
        }
    };
    // >>-- КІНЕЦЬ НОВОЇ ФУНКЦІЇ

    if (loading) return <p>Завантаження подій...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
            <h1>Ваші події</h1>
            <button onClick={handleLogout} style={{ padding: '10px 15px', backgroundColor: 'red', color: 'white', border: 'none', cursor: 'pointer', marginBottom: '20px' }}>
                Вийти
            </button>
            {/* <<-- Додаємо повідомлення про успіх */}
            {message && <p style={{ color: 'green', marginBottom: '10px' }}>{message}</p>}
            {events.length === 0 ? (
                <p>Наразі немає створених подій. Створіть нову!</p>
            ) : (
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    {events.map((event) => (
                        <li key={event.id} style={{
                            border: '1px solid #ccc',
                            padding: '15px',
                            marginBottom: '10px',
                            borderRadius: '5px'
                        }}>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                <h3>{event.title}</h3>
                                <div> {/* <<-- Обгортаємо кнопки в div */}
                                    <a href={`/events/${event.id}/edit`} style={{
                                        padding: '5px 10px',
                                        backgroundColor: 'blue',
                                        color: 'white',
                                        textDecoration: 'none',
                                        borderRadius: '3px',
                                        marginRight: '5px'
                                    }}>
                                        Редагувати
                                    </a>
                                    {/* <<-- НОВА КНОПКА ВИДАЛИТИ */}
                                    <button onClick={() => handleDelete(event.id)} style={{
                                        padding: '5px 10px',
                                        backgroundColor: 'red',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '3px',
                                        cursor: 'pointer'
                                    }}>
                                        Видалити
                                    </button>
                                </div> {/* <<-- Кінець div */}
                            </div>
                            <p><strong>Опис:</strong> {event.description || 'Немає'}</p>
                            <p><strong>Місце:</strong> {event.location || 'Не вказано'}</p>
                            <p><strong>Початок:</strong> {new Date(event.start_time).toLocaleString()}</p>
                            <p><strong>Статус:</strong> {event.status}</p>
                            <p><strong>ID Організатора:</strong> {event.organizer_id}</p>
                        </li>
                    ))}
                </ul>
            )}
            <p style={{marginTop: '20px' }}>
                <a href="/events/create" style={{ padding: '10px 15px', backgroundColor: 'purple', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
                    Створити нову подію
                </a>
            </p>
        </div>
    );
}