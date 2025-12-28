/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        border: "#e5e7eb",
        beige: {
          50: '#faf9f7',
          100: '#f5f3f0',
          200: '#eae6e0',
          300: '#d9d2c8',
          400: '#c4b9ab',
          500: '#b09f8e',
          600: '#9a8774',
          700: '#7d6b5c',
          800: '#68594d',
          900: '#564b42',
        },
        brown: {
          50: '#faf8f6',
          100: '#f3f0eb',
          200: '#e6ddd3',
          300: '#d4c4b3',
          400: '#bda68d',
          500: '#a68b6f',
          600: '#8f7358',
          700: '#765d4a',
          800: '#624d3f',
          900: '#524135',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'zoom-in': 'zoomIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        zoomIn: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
}

