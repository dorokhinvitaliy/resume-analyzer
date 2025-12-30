/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#000000',
        'brand-light': '#FFFFFF',
        'brand-gray': {
          DEFAULT: '#8A8A8E',
          light: '#3A3A3C',
          dark: '#1C1C1E',
          border: '#38383A',
        },
        'brand-accent': '#0A84FF',
      },
    },
  },
  plugins: [],
};
