/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#070E1F',
          900: '#0D1830',
          800: '#132140',
          700: '#1C2E54',
        },
        gold: {
          100: '#F8F1E1',
          200: '#EFE1BE',
          300: '#E6B85C',
          400: '#D49B38',
          500: '#B87F24',
        },
        muted: '#C8BC9F',
      },
      fontFamily: {
        serif: ['"Noto Serif TC"', '"Noto Serif CJK TC"', '"Noto Serif CJK HK"', 'Georgia', 'serif'],
        sans: ['"Noto Sans TC"', '"Noto Sans CJK TC"', '"Noto Sans CJK HK"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
