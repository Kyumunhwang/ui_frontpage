/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEF5FF',
          100: '#DCEBFE',
          500: '#3182F6',
          600: '#1B64DA',
        },
        surface: {
          bg: '#F2F4F6',
          card: '#FFFFFF',
          border: '#E5E8EB',
          muted: '#F9FAFB',
        },
        ink: {
          primary: '#191F28',
          secondary: '#4E5968',
          tertiary: '#8B95A1',
        },
      },
      fontFamily: {
        sans: [
          'Pretendard Variable',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'Apple SD Gothic Neo',
          'Noto Sans KR',
          'Segoe UI',
          'sans-serif',
        ],
        mono: [
          'JetBrains Mono',
          'Fira Code',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
    },
  },
  plugins: [],
};
