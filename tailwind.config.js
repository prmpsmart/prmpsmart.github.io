/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          bg: '#0e0b07',
          elevated: '#1b140a',
          sidebar: '#080604',
          text: '#efe3cc',
          muted: '#cdb98f',
          deep: '#8a6a2f',
          warm: '#f5b83d',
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
