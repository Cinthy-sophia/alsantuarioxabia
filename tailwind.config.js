/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'rose': {
          25: '#fef7f0',
          50: '#f9f2e5',
          100: '#f3e5d0',
          200: '#e7cba1',
          300: '#dbb172',
          400: '#cf9743',
          500: '#c37d14',
          600: '#9c6410',
          700: '#754b0c',
          800: '#4e3208',
          900: '#271904',
        },
        'emerald': {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        }
      },
      // Solo se declaran las fuentes que realmente se cargan en index.html
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'ui-serif', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};