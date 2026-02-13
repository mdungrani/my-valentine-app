/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#8B3A3A', // Deep Red / Burgundy
                secondary: '#E8D5D5', // Soft Pink
                accent: '#D4AF37', // Gold
                surface: '#FDFBF7', // Cream
                bg: '#FAFAFA', // White Smoke
            },
            fontFamily: {
                heading: ['"Playfair Display"', 'serif'],
                body: ['"Lato"', 'sans-serif'],
                script: ['"Great Vibes"', 'cursive'],
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'gradient-xy': 'gradient-xy 15s ease infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                'gradient-xy': {
                    '0%, 100%': {
                        'background-size': '200% 200%',
                        'background-position': 'left center'
                    },
                    '50%': {
                        'background-size': '200% 200%',
                        'background-position': 'right center'
                    }
                }
            }
        },
    },
    plugins: [],
}
