/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#1E2A22',
          light: '#2B3A2F',
          soft: '#44523F',
        },
        parchment: {
          DEFAULT: '#F6F1E7',
          dark: '#EDE5D3',
        },
        surface: '#FFFDF8',
        brass: {
          DEFAULT: '#B98B3E',
          dark: '#8F6A2E',
          light: '#D8B876',
        },
        burgundy: {
          DEFAULT: '#7A3B34',
          dark: '#5E2C27',
        },
        sage: {
          DEFAULT: '#7C8A72',
          light: '#A7B39C',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
