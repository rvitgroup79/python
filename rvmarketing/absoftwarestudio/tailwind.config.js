import forms from '@tailwindcss/forms';

export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#071A33',
          navy: '#0D2347',
          amber: '#F59E0B',
          gold: '#FBBF24',
          teal: '#F59E0B',
          slate: '#1E293B'
        },
        page: '#F8FAFC',

        // ---- Brutalist system (home page) ----
        // Near-black ink, warm paper and two electric blocks. No greys with
        // opacity, no gradients — colour is applied in flat slabs.
        ink: '#0B0B0C',
        paper: '#EDEAE3',
        volt: '#D8FF3E',
        blaze: '#FF4A17',
        smoke: '#1A1A1C'
      },
      fontFamily: {
        display: ['Archivo', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      boxShadow: {
        premium: '0 30px 80px rgba(7,26,51,0.14)',
        soft: '0 18px 40px rgba(15,23,42,0.08)',
        // Hard offset shadows — the only shadow the brutalist layer uses.
        hard: '6px 6px 0 0 #0B0B0C',
        'hard-sm': '4px 4px 0 0 #0B0B0C',
        'hard-paper': '6px 6px 0 0 #EDEAE3'
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' }
        }
      },
      animation: {
        ticker: 'ticker 38s linear infinite',
        'ticker-fast': 'ticker 22s linear infinite',
        blink: 'blink 1.1s step-end infinite'
      }
    }
  },
  plugins: [forms]
};
