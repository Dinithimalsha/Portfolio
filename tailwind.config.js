/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx}"
    ],
    theme: {
        extend: {
            colors: {
                'void': '#050505',
                'carbon': '#121212',
                'neon': '#ccff00',
                'cyan': '#00f0ff',
            },
            fontFamily: {
                'space': ['"Space Grotesk"', 'sans-serif'],
                'inter': ['Inter', 'sans-serif'],
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            backdropBlur: {
                xs: '2px',
            }
        },
    },
    plugins: [],
}
