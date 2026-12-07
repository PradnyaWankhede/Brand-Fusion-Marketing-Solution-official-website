/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bfms: {
          navy: '#082B63',
          'navy-dark': '#051D44',
          royal: '#0755B5',
          orange: '#F58220',
          'orange-hover': '#DF6F10',
          light: '#F4F6F9',
          text: '#18243A',
          muted: '#4B5B76',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(8, 43, 99, 0.08)',
        'card-hover': '0 14px 34px -6px rgba(8, 43, 99, 0.14)',
        nav: '0 2px 16px -2px rgba(8, 43, 99, 0.08)',
      },
    },
  },
  plugins: [],
};
