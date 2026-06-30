/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        white: '#FFFFFF',
        green: {
          DEFAULT: '#3A8C3F',
          light: '#C8EBC9',
        },
        fuchsia: {
          DEFAULT: '#D6006E',
        },
        dark: '#1A1A2E',
        mid: '#4A4A6A',
      },
      fontFamily: {
        sans: ['Century Gothic', 'Jost', 'sans-serif'],
        serif: ['Century Gothic', 'Jost', 'sans-serif'],
      },
      letterSpacing: {
        wide2: '0.04em',
      },
    },
  },
  plugins: [],
}
