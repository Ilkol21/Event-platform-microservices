// frontend/src/lib/api.ts
import axios from 'axios';
const USERS_BASE_URL = 'http://localhost:3000';
const EVENTS_BASE_URL = 'http://localhost:8000/api';
export const usersApi = axios.create({
    baseURL: USERS_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});
export const eventsApi = axios.create({
    baseURL: EVENTS_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});