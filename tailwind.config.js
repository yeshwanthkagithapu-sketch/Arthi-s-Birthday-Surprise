/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush:    '#FFF0F3',
        'soft-pink': '#FFAFC5',
        rose:     '#FF6B9D',
        'deep-rose': '#C7215D',
        'lavender-mist': '#F5F0FF',
        'soft-lavender': '#E8DEFF',
        lavender: '#C4ABFF',
        cream:    '#FFFBF7',
        'text-dark': '#4A1942',
        'text-mid':  '#7A3A6E',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        dancing:  ['"Dancing Script"', 'cursive'],
        lato:     ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
