/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./App.tsx"
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                background: '#fafaf9', // Stone 50
                surface: '#ffffff',
                surfaceHighlight: '#f5f5f4', // Stone 100
                textMain: '#1c1917', // Stone 900
                textMuted: '#57534e', // Stone 600
                accent: {
                    primary: '#1c1917', // Black/Dark Stone for stark Berlin look
                    secondary: '#57534e', // Stone 600
                    gold: '#d4af37', // Subtle gold for luxury
                    brandBlue: '#2563eb', // Logo Blue
                }
            },
            boxShadow: {
                'soft': '0 4px 20px -2px rgba(28, 25, 23, 0.05)',
                'card': '0 0 0 1px rgba(0,0,0,0.03), 0 2px 8px rgba(0,0,0,0.04)',
                'card-hover': '0 0 0 1px rgba(0,0,0,0.05), 0 20px 40px -10px rgba(0,0,0,0.1)',
                'float': '0 20px 50px -10px rgba(0,0,0,0.15)',
            },
            backgroundImage: {
                'gradient-fade': 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 100%)',
            }
        },
    },
    plugins: [],
}
