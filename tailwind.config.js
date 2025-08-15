/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: '#fdf2f2',
          100: '#fce7e7',
          200: '#f7d2d2',
          300: '#f0b0b0',
          400: '#e68181',
          500: '#d95757',
          600: '#c23d3d',
          700: '#8B2635',
          800: '#7a1f2e',
          900: '#6b1d2c',
          950: '#3a0d14',
        },
        cream: {
          50: '#fefdfb',
          100: '#F5F5DC',
          200: '#f0efd4',
          300: '#e9e7c7',
          400: '#e0ddb5',
          500: '#d3cf9f',
          600: '#c2bb82',
          700: '#a89b5a',
          800: '#8b7f49',
          900: '#72683e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
      },
      keyframes: {
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(30px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
    },
  },
  plugins: [],
};