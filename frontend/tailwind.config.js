/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/app/**/*.{js,ts,jsx,tsx}',       // всі файли у папці app
        './src/components/**/*.{js,ts,jsx,tsx}', // всі файли у папці components
    ],
    theme: {
        extend: {},
    },
    plugins: [],
};
