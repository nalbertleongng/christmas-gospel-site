/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#050914',
          900: '#081024',
          800: '#0F1B38',
          700: '#17274E',
        },
        gold: {
          100: '#FEF7E0',
          200: '#FBE8B0',
          300: '#F5CE78',
          400: '#EAB34B',
          500: '#D4952A',
          600: '#B07419',
        },
        crimson: {
          500: '#C94A52',
          600: '#A83840',
        },
      },
      fontFamily: {
        serif: ['"Noto Serif TC"', '"Noto Serif CJK TC"', '"Noto Serif CJK HK"', 'Georgia', 'serif'],
        sans: ['"Noto Sans TC"', '"Noto Sans CJK TC"', '"Noto Sans CJK HK"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
