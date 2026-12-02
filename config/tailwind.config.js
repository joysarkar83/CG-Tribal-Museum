/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: '#550000',
        'maroon-dark': '#480101',
        cream: '#F8F4EC',
        gold: '#FFD700',
        'gold-dark': '#d0b104',
        dull: '#f4f4f4',
        bronze: '#a06b3f',
        'bronze-dark': '#8a5a33',
        sage: '#82c14E',
        parchment: '#fcdab1',
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        oswald: ['Oswald', 'sans-serif'],
        merriweather: ['Merriweather', 'serif'],
        playfair: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
};
