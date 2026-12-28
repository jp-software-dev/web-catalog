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
          gold: '#edff39',   // Verde eléctrico (acento)
          goldlight: '#f6ff9a', // Verde claro para hovers
          dark: '#4a6a82',   // Azul estudio (fondo)
          black: '#2b475b',  // Azul profundo (barra y contrastes)
          card: '#35586e',   // Panel para tarjetas
          text: '#ffffff'    // Blanco
        },
        // Grises recalibrados sobre azul: textos secundarios claros y líneas en blanco translúcido
        gray: { 200: '#f4f8fa', 300: '#e1eaf0', 400: '#d6e2ea', 500: '#bccfdb', 700: '#ffffff45', 800: '#ffffff30', 900: '#ffffff1f' },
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
