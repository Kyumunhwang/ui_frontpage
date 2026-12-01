/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        toss: {
          blue: '#3182F6',
          blueHover: '#1B64DA',
          blueSoft: '#E8F3FF',
          bg: '#F2F4F6',
          surface: '#FFFFFF',
          text: '#191F28',
          subtext: '#4E5968',
          muted: '#8B95A1',
          border: '#E5E8EB',
        },
      },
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
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.92) translateY(8px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        confettiFall: {
          '0%': { transform: 'translateY(-12px) rotate(0deg) scale(0.8)', opacity: '1' },
          '80%': { opacity: '1' },
          '100%': { transform: 'translateY(140px) rotate(320deg) scale(1)', opacity: '0' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.75' },
          '70%': { transform: 'scale(1.35)', opacity: '0' },
          '100%': { transform: 'scale(1.35)', opacity: '0' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.6s infinite linear',
        popIn: 'popIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        confettiFall: 'confettiFall 1.8s cubic-bezier(0.2, 0.8, 0.4, 1) forwards',
        pulseRing: 'pulseRing 1.8s cubic-bezier(0.2, 0.8, 0.4, 1) infinite',
      },
    },
  },
  plugins: [],
};
