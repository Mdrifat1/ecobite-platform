/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enables dark mode toggling
  theme: {
    extend: {
      colors: {
        eco: {
          light: '#e8f5e9',
          DEFAULT: '#4caf50',
          dark: '#2e7d32',
          earth: '#8d6e63'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Premium modern font
      }
    },
  },
  plugins: [],
}