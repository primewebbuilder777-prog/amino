/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'ma-dark': '#003350',
        'ma-blue': '#006699',
      },
    },
  },
  plugins: [],
}