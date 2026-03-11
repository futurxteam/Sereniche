/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx}"
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Playfair Display', 'Georgia', 'serif'],
            },
            colors: {
                cream: {
                    50: '#fdfbfe',
                    100: '#f9f6fc',
                    200: '#f1eaf7',
                    300: '#e3d6ef',
                    400: '#cfbce3',
                    500: '#b69bd2',
                    600: '#9b7bbf',
                    700: '#8260a5',
                    800: '#6d5189',
                    900: '#47325b',
                },
                sage: {
                    50: '#f6f3fb',
                    100: '#ede6f5',
                    200: '#dcd1ee',
                    300: '#c5b1e3',
                    400: '#ab8cd5',
                    500: '#9168c4',
                    600: '#7b4fad',
                    700: '#643f8e',
                    800: '#543675',
                    900: '#36224d',
                },
            },
            animation: {
                'fade-in': 'fadeIn 0.6s ease-out forwards',
                'slide-up': 'slideUp 0.8s ease-out forwards',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
        },
    },
    plugins: [],
}