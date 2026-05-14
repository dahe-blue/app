/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        wechat: {
          green: '#07C160',
          bg: '#EDEDED',
          text: '#191919',
        },
      },
    },
  },
  plugins: [],
}
