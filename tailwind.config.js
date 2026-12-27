/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          bg: '#0E1319',
          elevated: '#1B140B',
          sidebar: '#0A0806',
          text: '#F3E8D8',
          muted: '#C9B49A',
          deep: '#917034',
          warm: '#D6AF53',
        },
      },
      fontFamily: {
        display: ['Montserrat', 'Arial', 'sans-serif'],
        sans: ['Questrial', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
