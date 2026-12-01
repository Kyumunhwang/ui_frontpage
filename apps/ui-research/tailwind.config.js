/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Pretendard Variable"',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Apple SD Gothic Neo"',
          '"Noto Sans KR"',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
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
          surface: '#FFFFFF',
          surfaceAlt: '#F9FAFB',
          text: '#191F28',
          textSecondary: '#4E5968',
          textMuted: '#8B95A1',
          border: '#E5E8EB',
        },
      },
      borderRadius: {
        xs: '2px',
      },
      boxShadow: {
        '2xs': '0 1px 2px rgba(0, 27, 55, 0.03)',
        xs: '0 1px 4px rgba(0, 27, 55, 0.05)',
        card: '0 2px 12px rgba(0, 27, 55, 0.04)',
        cardHover: '0 8px 24px rgba(0, 27, 55, 0.08)',
        device: '0 20px 50px rgba(0, 27, 55, 0.12)',
      },
    },
  },
  plugins: [],
};
