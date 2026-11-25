/** Tailwind config for the homepage-only bundle (dist/home.css). @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./assets/js/main.js",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#eb1a32', dark: '#c51628', light: '#ff3b52' },
      },
      fontFamily: {
        sans: ['Tajawal', 'Tahoma', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
