// frontend/src/app/events/[id]/edit/page.tsx
'use client';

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
}

interface EditEventPageProps {
    params: {
        id: string;
    };
}

export default function EditEventPage({ params }: EditEventPageProps) {
    const { id } = params;
    const [event, setEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const router = useRouter();

    useEffect(() => {
        const fetchEvent = async () => {
            const token = localStorage.getItem('accessToken');
            if (!token) {
                router.push('/login');
                return;
            }

            try {
                eventsApi.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                const response = await eventsApi.get(`/events/${id}`);
                setEvent(response.data);
            } catch (error: unknown) {
                if (axios.isAxiosError(error)) {
                    setMessage(`Помилка завантаження: ${error.response?.data?.message || error.message}`);
                } else {
                    setMessage(`Сталася невідома помилка: ${String(error)}`);
                }
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('accessToken');
        if (!token) {
            router.push('/login');
            return;
        }

        // Перетворення формату дати/часу для Laravel (з YYYY-MM-DDTHH:mm на YYYY-MM-DD HH:mm:ss)
        const formattedStartTime = event?.start_time ? new Date(event.start_time).toISOString().slice(0, 19).replace('T', ' ') : null;
        const formattedEndTime = event?.end_time ? new Date(event.end_time).toISOString().slice(0, 19).replace('T', ' ') : null;

        // Формуємо дані для відправки
        const updatedEventData = {
            title: event?.title,
            description: event?.description,
            location: event?.location,
            start_time: formattedStartTime,
            end_time: formattedEndTime,
            price: event?.price,
            status: event?.status,
        };

        try {
            eventsApi.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            await eventsApi.put(`/events/${id}`, updatedEventData);
            setMessage('Подія успішно оновлена!');
            router.push('/dashboard');
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setMessage(`Помилка оновлення: ${error.response?.data?.message || JSON.stringify(error.response?.data?.errors) || error.message}`);
            } else {
                setMessage(`Сталася невідома помилка: ${String(error)}`);
            }
        }
    };

    if (loading) return <p>Завантаження даних події...</p>;
    if (message) return <p style={{ color: 'red' }}>{message}</p>;
    if (!event) return <p>Подія не знайдена.</p>;

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
            <h1>Редагувати подію: {event.title}</h1>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="title">Назва:</label>
                    <input type="text" id="title" value={event.title} onChange={(e) => setEvent({ ...event, title: e.target.value })} required style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="description">Опис:</label>
                    <textarea id="description" value={event.description || ''} onChange={(e) => setEvent({ ...event, description: e.target.value })} style={{ width: '100%', padding: '8px' }}></textarea>
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="location">Місце проведення:</label>
                    <input type="text" id="location" value={event.location || ''} onChange={(e) => setEvent({ ...event, location: e.target.value })} style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="startTime">Час початку:</label>
                    <input type="datetime-local" id="startTime" value={event.start_time?.substring(0, 16) || ''} onChange={(e) => setEvent({ ...event, start_time: e.target.value })} required style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="endTime">Час закінчення:</label>
                    <input type="datetime-local" id="endTime" value={event.end_time?.substring(0, 16) || ''} onChange={(e) => setEvent({ ...event, end_time: e.target.value })} style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="price">Ціна:</label>
                    <input type="number" id="price" value={event.price || ''} onChange={(e) => setEvent({ ...event, price: parseFloat(e.target.value) || null })} step="0.01" style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="status">Статус:</label>
                    <select id="status" value={event.status || ''} onChange={(e) => setEvent({ ...event, status: e.target.value })} style={{ width: '100%', padding: '8px' }}>
                        <option value="active">Активна</option>
                        <option value="draft">Чернетка</option>
                        <option value="cancelled">Скасована</option>
                        <option value="completed">Завершена</option>
                    </select>
                </div>
                <button type="submit" style={{ padding: '10px 15px', backgroundColor: 'blue', color: 'white', border: 'none', cursor: 'pointer' }}>
                    Зберегти зміни
                </button>
            </form>
        </div>
    );
}