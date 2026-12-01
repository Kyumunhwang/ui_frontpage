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
          dangerLight: '#FFEBEE',
          success: '#00B386',
          successLight: '#E6F9F3',
          warning: '#F59E0B',
          warningLight: '#FEF3C7',
          dark: '#1E2532',
        },
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        popIn: {
          '0%': { opacity: '0', transform: 'translateY(8px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-6px)' },
          '40%': { transform: 'translateX(6px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.92)', opacity: '0.75' },
          '70%': { transform: 'scale(1.12)', opacity: '0.15' },
          '100%': { transform: 'scale(0.92)', opacity: '0.75' },
        },
      },
      animation: {
        popIn: 'popIn 0.25s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        shake: 'shake 0.36s ease-in-out',
        pulseRing: 'pulseRing 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
