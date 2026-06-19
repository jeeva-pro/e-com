/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#0f172a',
        cloud: '#f8fafc',
        brand: {
          50: '#eef8ff',
          100: '#d9efff',
          200: '#b8e1ff',
          300: '#82caff',
          500: '#1683e2',
          600: '#0d66bc',
          700: '#0b5299',
        },
        market: {
          amber: '#ffb020',
          coral: '#f05d5e',
          mint: '#20b486',
          violet: '#7c5cff',
        },
      },
      boxShadow: {
        soft: '0 18px 60px rgba(15, 23, 42, 0.10)',
        card: '0 10px 30px rgba(15, 23, 42, 0.08)',
      },
      animation: {
        'fade-up': 'fadeUp 0.45s ease both',
        shimmer: 'shimmer 1.5s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(14px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-700px 0' },
          '100%': { backgroundPosition: '700px 0' },
        },
      },
    },
  },
  plugins: [],
};
