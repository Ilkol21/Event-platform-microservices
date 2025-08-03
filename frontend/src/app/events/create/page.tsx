// frontend/src/app/events/create/page.tsx
"use client";

import { useState } from 'react';
import { eventsApi } from '@/lib/api';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function CreateEventPage() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [price, setPrice] = useState('');
    const [status, setStatus] = useState('active');
    const [message, setMessage] = useState('');
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('accessToken');
        if (!token) {
            router.push('/login');
            return;
        }

        // Перетворюємо формат дати/часу для Laravel з YYYY-MM-DDTHH:mm на YYYY-MM-DD HH:mm:ss
        const formattedStartTime = startTime ? new Date(startTime).toISOString().slice(0, 19).replace('T', ' ') : null;
        const formattedEndTime = endTime ? new Date(endTime).toISOString().slice(0, 19).replace('T', ' ') : null;

        const eventData = {
            title,
            description,
            location,
            start_time: formattedStartTime,
            end_time: formattedEndTime,
            price: price ? parseFloat(price) : null,
            status,
        };

        // Логуємо дані для діагностики в консоль браузера
        console.log('Sending event data:', eventData);

        try {
            eventsApi.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            const response = await eventsApi.post('/events', eventData);
            setMessage('Подія успішно створена!');
            router.push('/dashboard');
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                // Логуємо помилку з бекенду для діагностики
                console.error('Backend validation error:', error.response?.data);
                setMessage(`Помилка створення події: ${error.response?.data?.message || JSON.stringify(error.response?.data?.errors) || error.message}`);
            } else {
                setMessage(`Сталася невідома помилка: ${String(error)}`);
            }
        }
    };


    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
            <h1>Створити нову подію</h1>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="title">Назва:</label>
                    <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} required style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="description">Опис:</label>
                    <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: '100%', padding: '8px' }}></textarea>
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="location">Місце проведення:</label>
                    <input type="text" id="location" value={location} onChange={(e) => setLocation(e.target.value)} style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="startTime">Час початку (РРРР-ММ-ДД ГГ:ХХ:СС):</label>
                    <input type="datetime-local" id="startTime" value={startTime} onChange={(e) => setStartTime(e.target.value)} required style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="endTime">Час закінчення (РРРР-ММ-ДД ГГ:ХХ:СС, необов&#39;язково):</label>
                    <input type="datetime-local" id="endTime" value={endTime} onChange={(e) => setEndTime(e.target.value)} style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="price">Ціна (необов&#39;язково):</label>
                    <input type="number" id="price" value={price} onChange={(e) => setPrice(e.target.value)} step="0.01" style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="status">Статус:</label>
                    <select id="status" value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: '100%', padding: '8px' }}>
                        <option value="active">Активна</option>
                        <option value="draft">Чернетка</option>
                        <option value="cancelled">Скасована</option>
                        <option value="completed">Завершена</option>
                    </select>
                </div>
                <button type="submit" style={{ padding: '10px 15px', backgroundColor: 'purple', color: 'white', border: 'none', cursor: 'pointer' }}>
                    Створити подію
                </button>
            </form>
            {message && <p style={{ marginTop: '10px', color: message.includes('Помилка') ? 'red' : 'green' }}>{message}</p>}
        </div>
    );
}