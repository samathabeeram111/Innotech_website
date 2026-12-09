/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#D6EFD8',
          medium: '#80AF81',
          DEFAULT: '#508D4E',
          dark: '#1A5319',
        }
      },
      fontFamily: {
        'nunito': ['"Nunito Sans"', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
} 