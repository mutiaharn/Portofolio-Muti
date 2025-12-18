/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        deepblue: '#0b1226',
        deepblue2: '#0f1724',
        slateglass: '#111827',
        pinkAccent: '#ff6fa3'
      }
    }
  },
  plugins: [],
}
