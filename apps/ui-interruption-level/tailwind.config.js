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
      colors: {
        toss: {
          blue: '#3182F6',
          blueHover: '#1B64DA',
          blueSoft: '#E8F3FF',
          bg: '#F2F4F6',
          surface: '#FFFFFF',
          ink: '#191F28',
          secondary: '#4E5968',
          muted: '#8B95A1',
          border: '#E5E8EB',
          danger: '#F04452',
          dangerSoft: '#FFEBEE',
          warning: '#FF9500',
          success: '#00B386',
        },
      },
      keyframes: {
        'toast-up': {
          '0%': { opacity: '0', transform: 'translate(-50%, 14px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translate(-50%, 0) scale(1)' },
        },
        'snackbar-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'sheet-up': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        'modal-pop': {
          '0%': { opacity: '0', transform: 'scale(0.94) translateY(6px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.7' },
          '70%': { transform: 'scale(1.32)', opacity: '0' },
          '100%': { transform: 'scale(1.32)', opacity: '0' },
        },
      },
      animation: {
        'toast-up': 'toast-up 0.24s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'snackbar-up': 'snackbar-up 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'sheet-up': 'sheet-up 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'modal-pop': 'modal-pop 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fade-in 0.2s ease-out forwards',
        'pulse-ring': 'pulse-ring 1.8s cubic-bezier(0.24, 0, 0.38, 1) infinite',
      },
    },
  },
  plugins: [],
};
