/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060e1c',
          900: '#0B1829',
          800: '#0F1E35',
          700: '#112238',
          600: '#162A47',
          500: '#1D3557',
        },
        steel: {
          600: '#5E7A94',
          500: '#7A90A8',
          400: '#A8BECD',
          300: '#C5D8E6',
          200: '#DDE9F0',
        },
        orange: {
          700: '#C4521A',
          600: '#D95D1A',
          500: '#E8621A',
          400: '#F4844A',
          300: '#F9A87A',
          100: '#FEE8D8',
        },
        cream: {
          100: '#F5F0E8',
          200: '#EDE4D2',
        },
      },
      fontFamily: {
        display: ['"Open Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Open Sans"', 'system-ui', 'sans-serif'],
        elegant: ['"Open Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'overline': '0.18em',
      },
      boxShadow: {
        'orange': '0 8px 28px rgba(232, 98, 26, 0.35)',
        'card': '0 4px 24px rgba(0,0,0,0.25)',
        'card-hover': '0 20px 48px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
}
