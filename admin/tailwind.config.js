/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        zenith: { 400: '#748ffc', 500: '#5c7cfa', 600: '#4c6ef5', 700: '#4263eb' },
        dark: { 900: '#0a0a0f', 800: '#12121a', 700: '#1a1a27', 600: '#222233', 500: '#2a2a3d' },
      },
    },
  },
  plugins: [],
};
