/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'algeria-green': '#006633',
        'algeria-red': '#d21034',
      }
    },
  },
  plugins: [],
}