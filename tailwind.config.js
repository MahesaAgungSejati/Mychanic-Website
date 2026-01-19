/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mychanic: {
          light: '#AF48D8',
          dark: '#59338D',
          accent: '#FED511',
          bg: '#F1F4FF',
        }
      },
      fontFamily: {
        // Ganti default sans menjadi Outfit
        sans: ['"Outfit"', 'sans-serif'], 
        // Buat utility baru untuk judul bernama 'font-display'
        display: ['"Chakra Petch"', 'sans-serif'], 
      }
    },
  },
  plugins: [],
}