/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        naver: {
          green: '#03c75a',
          dark: '#1e293b',
        }
      }
    },
  },
  plugins: [],
}
