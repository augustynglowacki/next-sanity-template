import type { Config } from 'tailwindcss';

const config = {
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
    '*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        'mobile-xs': '350px',
        'mobile-sm': '375px',
        'mobile-md': '425px',
        '2xl': '1400px',
        '3xl': '1600px',
      },
      fontFamily: {
        sans: ['var(--font-poppins)'],
      },
      colors: {
        primary: {
          lighter: '#E6EBF2', // Light navy blue
          light: '#4D5B73', // Light navy blue
          DEFAULT: '#1A2A44', // Navy blue
          dark: '#1f2329', // Dark heading color
          darker: '#111D30', // Darker navy blue
        },
        'primary-accent': {
          DEFAULT: '#0058a3', // Strong blue,
          dark: '#004480',
          darker: '#00305D',
          darkest: '#001C3A',
        },
        highlight: {
          DEFAULT: '#FFB800', // Bright yellow/orange
          light: '#FFD466',
          dark: '#CC9300',
        },
        secondary: {
          light: '#F5F7FA',
          DEFAULT: '#E6EBF2',
          dark: '#C5D0E0',
          darker: '#A4B5CC',
          darkest: '#8399B8',
        },
      },
    },
  },
} satisfies Config;

export default config;
