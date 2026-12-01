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
          '"Fira Code"',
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
          blueSoft: '#E8F3FF',
          bg: '#F2F4F6',
          surface: '#FFFFFF',
          border: '#E5E8EB',
          textPrimary: '#191F28',
          textSecondary: '#4E5968',
          textTertiary: '#8B95A1',
        },
      },
      boxShadow: {
        toss: '0 2px 12px rgba(25, 31, 40, 0.04)',
        tossHover: '0 8px 24px rgba(25, 31, 40, 0.08)',
        tossCard: '0 4px 20px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
};
