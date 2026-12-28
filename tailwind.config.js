/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        'tablet': '768px',
      },
      stroke: {
        default: '#4d4d4d',
        hover: '#fff',
      },
    },
  },
  plugins: [],
};
