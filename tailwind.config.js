/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./**/*.html",
    "./includes/**/*.html",
    "./assets/js/**/*.js",
    "./src/**/*.{html,js}",
    "!./node_modules/**",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#eb1a32', dark: '#c51628', light: '#ff3b52' },
      },
    },
  },
  plugins: [],
}
