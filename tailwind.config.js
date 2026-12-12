/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14110F',
        ink2: '#1B1714',
        ink3: '#241F1B',
        sand: '#E8DCC8',
        ember: '#FF5B2E',
      },
      fontFamily: {
        display: ['var(--font-tajawal)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-tajawal)', 'system-ui', 'sans-serif'],
        latin: ['var(--font-rubik)', 'system-ui', 'sans-serif'],
      },
      maxWidth: { wrap: '1320px' },
    },
  },
  plugins: [],
};
