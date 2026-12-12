/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F4F2EA',
        paper2: '#E9E6DA',
        carbon: '#0C0C0C',
        carbon2: '#1A1A1A',
        flame: '#FF4A1C',
        smoke: '#6E6E68',
        line: '#CFCBBD',
      },
      fontFamily: {
        display: ['Alexandria', 'sans-serif'],
        sans: ['Alexandria', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      maxWidth: { wrap: '1240px' },
      borderRadius: { xl2: '18px' },
    },
  },
  plugins: [],
};
