/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#121212',
        accent: '#00BFFF',
        error: '#FF4B4B',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
