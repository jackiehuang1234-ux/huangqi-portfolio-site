/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111111',
        paper: '#f7f3ea',
        note: '#fff7bf',
        pop: '#ffd73d',
        mist: '#eeeeea',
        graphite: '#4b4a45',
      },
      fontFamily: {
        sans: [
          'Inter',
          'PingFang SC',
          'Hiragino Sans GB',
          'Microsoft YaHei',
          'Noto Sans SC',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
      },
      boxShadow: {
        sticker: '6px 6px 0 #111111',
        paper: '0 18px 40px rgba(17, 17, 17, 0.08)',
      },
    },
  },
  plugins: [],
};
