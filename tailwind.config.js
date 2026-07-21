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
        // Display sizes need slight negative tracking to stay optically even.
        display: '-0.015em',
      },
      boxShadow: {
        // Tinted with the brand navy so elevation reads warm, not grey.
        soft: '0 1px 2px rgba(26, 26, 46, 0.04), 0 4px 12px -2px rgba(26, 26, 46, 0.05)',
        lift: '0 2px 4px rgba(26, 26, 46, 0.04), 0 14px 30px -8px rgba(26, 26, 46, 0.10)',
        press: '0 1px 2px rgba(26, 26, 46, 0.06)',
      },
      transitionTimingFunction: {
        'out-soft': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'inout-soft': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        250: '250ms',
      },
    },
  },
  plugins: [],
}
