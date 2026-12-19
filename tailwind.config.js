/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dce5f2',
          200: '#b8cbe6',
          300: '#89a7d4',
          400: '#597ebd',
          500: '#355aa0',
          600: '#254482',
          700: '#1b3466',
          800: '#12254a',
          900: '#0b1936',
          950: '#071126',
        },
        teal: {
          50: '#effefa',
          100: '#c7fff1',
          200: '#90fee4',
          300: '#51f6d4',
          400: '#1ee3c0',
          500: '#0dc4a6',
          600: '#079e88',
          700: '#0a7e6e',
          800: '#0d6358',
          900: '#105249',
          950: '#02322d',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(11 25 54 / 0.06), 0 1px 2px -1px rgb(11 25 54 / 0.04)',
        'card-hover': '0 10px 25px -5px rgb(11 25 54 / 0.08), 0 4px 10px -4px rgb(13 196 166 / 0.08)',
      },
    },
  },
  plugins: [],
};
