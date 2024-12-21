/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {screens: {
      'tablet': '768px', 
    },  stroke: {
      default: '#4d4d4d',
      hover: '#fff',
    },},
  },
  plugins: [],
}

