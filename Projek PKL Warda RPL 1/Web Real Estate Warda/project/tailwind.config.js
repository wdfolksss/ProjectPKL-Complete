/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        primary: '#68EB9C',  // Warna primary yang kamu inginkan
        secondary: '#F7E7DC', // Warna secondary yang kamu inginkan
      },
      screens: {
        'sm': '375px',   // untuk perangkat kecil
        'md': '768px',   // untuk perangkat sedang
        'lg': '1024px',  // untuk perangkat besar
        'xl': '1440px',  // untuk perangkat ekstra besar
        '2xl': '1536px', // untuk perangkat super besar
      },
    },
  },
  plugins: [],
}