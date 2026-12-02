/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Pretendard Variable',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'Apple SD Gothic Neo',
          'Noto Sans KR',
          'Malgun Gothic',
          'sans-serif',
        ],
        mono: [
          'JetBrains Mono',
          'Fira Code',
          'SFMono-Regular',
          'Consolas',
          'monospace',
        ],
      },
      colors: {
        toss: {
          blue: '#3182F6',
          blueHover: '#1B64DA',
          blueLight: '#E8F3FF',
          bg: '#F2F4F6',
          card: '#FFFFFF',
          ink: '#191F28',
          sub: '#4E5968',
          muted: '#8B95A1',
          border: '#E5E8EB',
          danger: '#F04452',
          dangerLight: '#FFF0F1',
          dark: '#1E2532',
        },
      },
    },
  },
  plugins: [],
};
