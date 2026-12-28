import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: '#ff4d4d',   // Rojo de acción (acento)
          goldlight: '#ff7a7a', // Rojo claro para hovers
          dark: '#141518',   // Grafito (fondo)
          black: '#0c0d0f',  // Grafito profundo (barra y contrastes)
          card: '#1d1f23',   // Panel para tarjetas
          text: '#ffffff'    // Blanco
        },
        // Grises neutros para textos secundarios y líneas
        gray: { 200: '#e8e8ea', 300: '#d4d4d8', 400: '#b4b4bb', 500: '#96969f', 700: '#4a4c54', 800: '#303238', 900: '#232529' },
      },
      fontFamily: {
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
} satisfies Config
