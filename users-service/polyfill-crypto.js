// users-service/polyfill-crypto.js
console.log('Applying crypto.randomUUID() polyfill...');
const { v4: uuidv4 } = require('uuid');

// Перевіряємо, чи існує глобальний об'єкт crypto та чи є в ньому randomUUID
if (typeof global.crypto === 'undefined' || typeof global.crypto.randomUUID === 'undefined') {
    if (typeof global.crypto === 'undefined') {
        global.crypto = {}; // Якщо crypto взагалі не існує, створюємо його
    }
    // Додаємо randomUUID як функцію, яка повертає uuidv4 з бібліотеки uuid
    global.crypto.randomUUID = uuidv4;
    console.log('crypto.randomUUID() polyfill applied.');
} else {
    console.log('crypto.randomUUID() already exists, no polyfill needed.');
}