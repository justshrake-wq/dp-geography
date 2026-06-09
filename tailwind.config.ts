import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{md,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#fdfaf3',
          100: '#f8f0dc',
          200: '#f0e0b8',
          DEFAULT: '#f5f0e8',
        },
        forest: {
          50: '#e8f0e0',
          100: '#c8ddb0',
          400: '#5a8a2e',
          500: '#3d6b1f',
          600: '#2d5016',
          700: '#1e3a0e',
          DEFAULT: '#2d5016',
        },
        earth: {
          300: '#c4a055',
          400: '#b08a2a',
          500: '#8b6914',
          600: '#6b5010',
          DEFAULT: '#8b6914',
        },
        ocean: {
          300: '#5b8fcc',
          400: '#3a6faa',
          500: '#1e3a5f',
          600: '#142a47',
          DEFAULT: '#1e3a5f',
        },
        stone: {
          100: '#e8e4dc',
          200: '#d4cec4',
          500: '#7a7060',
          700: '#4a4438',
          DEFAULT: '#7a7060',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'topo': "url('/topo.svg')",
      },
    },
  },
  plugins: [],
};

export default config;
