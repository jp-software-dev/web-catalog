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
          gold: '#edff39',   // Amarillo de la escena 3D (acento)
          goldlight: '#f3ff86', // Amarillo claro para hovers
          dark: '#1e3242',   // Azul estudio profundo (fondo)
          black: '#162633',  // Azul noche (barra y contrastes)
          card: '#294256',   // Panel para tarjetas
          text: '#ffffff'    // Blanco
        },
        // Grises azulados para textos secundarios y líneas
        gray: { 200: '#eef4f7', 300: '#e1eaf0', 400: '#c2d2de', 500: '#a3b9c9', 700: '#54758c', 800: '#3b586e', 900: '#2c465a' },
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
