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
          'system-ui',
          'Roboto',
          'Helvetica Neue',
          'Segoe UI',
          'Apple SD Gothic Neo',
          'Noto Sans KR',
          'Malgun Gothic',
          'sans-serif',
        ],
        mono: [
          'JetBrains Mono',
          'Fira Code',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      colors: {
        toss: {
          bg: '#F2F4F6',
          card: '#FFFFFF',
          blue: '#3182F6',
          blueHover: '#1B64DA',
          blueLight: '#E8F3FF',
          red: '#F04452',
          redLight: '#FFF0F1',
          green: '#00B37E',
          greenLight: '#E8FAF3',
          ink: '#191F28',
          sub: '#4E5968',
          muted: '#8B95A1',
          border: '#E5E8EB',
        },
      },
    },
  },
  plugins: [],
};
