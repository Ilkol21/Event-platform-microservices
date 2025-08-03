// users-service/load-crypto.js
console.log('Loading crypto module globally...');
try {
    require('crypto');
    console.log('Crypto module loaded successfully.');
} catch (e) {
    console.error('Failed to load crypto module:', e);
}