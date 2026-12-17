/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          bg: '#070403',
          elevated: '#1a0b05',
          sidebar: '#040202',
          text: '#fff1e6',
          muted: '#e0b9a0',
          deep: '#d9480f',
          warm: '#ffb000',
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
