const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/views/*.blade.php',
        './resources/js/Pages/**/*.{js,ts,jsx,tsx}',
        './resources/js/Components/**/*.{js,ts,jsx,tsx}',
        './resources/js/Layouts/**/*.{js,ts,jsx,tsx}'

    ],
    plugins: [require('@tailwindcss/forms')],
}; 
