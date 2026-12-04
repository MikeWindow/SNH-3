/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#172333',
          900: '#0E1622',
          800: '#131E30',
          light: '#243452',
        },
        cobalt: {
          DEFAULT: '#2457D6',
          dark: '#1B41A3',
          light: '#4A73E0',
        },
        cyan: {
          DEFAULT: '#16C5D8',
          dark: '#0FA3B3',
        },
        mist: '#F3F6FA',
      },
      fontFamily: {
        display: ['Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Public Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
