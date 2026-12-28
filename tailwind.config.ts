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
          gold: '#f97316',   // Naranja de acción (acento)
          goldlight: '#fb923c', // Naranja claro para hovers
          dark: '#0f172a',   // Pizarra (fondo)
          black: '#0a1120',  // Pizarra profunda (barra y contrastes)
          card: '#1e293b',   // Panel para tarjetas
          text: '#ffffff'    // Blanco
        },
        // Grises pizarra para textos secundarios y líneas
        gray: { 200: '#e2e8f0', 300: '#cbd5e1', 400: '#a7b4c6', 500: '#8b9bb1', 700: '#475569', 800: '#334155', 900: '#1e293b' },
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
