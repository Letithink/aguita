/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#667972',
          dark: '#4A4336',
          light: '#aec9b2',
        },
        secondary: {
          DEFAULT: '#151717',
          muted: '#8A8783',
        },
        background: {
          DEFAULT: '#F5FAF8',
          soft: '#D9E0DA',
        },
        neutral: {
          dark: '#151717',
          mid: '#8A8783',
          light: '#F5FAF8',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'Helvetica Neue',
          'Arial',
          'system-ui',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}