import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}',
    './utils/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#E8C56A',
        maroon: '#8E1A28',
        cream: '#FFF4E4',
        brown: '#3A1F18',
        ink: '#0C0605',
        rose: '#C45C5C',
      },
      boxShadow: {
        royal: '0 18px 60px rgba(142, 26, 40, 0.28), 0 0 40px rgba(232, 197, 106, 0.12)',
        glow: '0 0 48px rgba(232, 197, 106, 0.42)',
        depth: '0 25px 50px rgba(0,0,0,0.45), 0 0 0 1px rgba(232,197,106,0.12)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-18px) translateX(8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-12vh) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(540deg)', opacity: '0' },
        },
        cursorGlow: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.7' },
          '50%': { transform: 'scale(1.2)', opacity: '1' },
        },
        depthFloat: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(0,-14px,24px) scale(1.03)' },
        },
      },
      animation: {
        floaty: 'floaty 9s ease-in-out infinite',
        shimmer: 'shimmer 5s linear infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        petalFall: 'petalFall 16s linear infinite',
        cursorGlow: 'cursorGlow 1.8s ease-in-out infinite',
        depthFloat: 'depthFloat 7s ease-in-out infinite',
      },
      backgroundImage: {
        'royal-gradient':
          'radial-gradient(circle at top, rgba(232,197,106,0.28), transparent 30%), linear-gradient(180deg, rgba(142,26,40,0.95), rgba(12,6,5,1))',
        'cream-gradient':
          'linear-gradient(180deg, rgba(255,244,228,1), rgba(255,236,210,1))',
        pattern:
          'radial-gradient(circle at 25% 20%, rgba(232,197,106,0.16) 0 1px, transparent 1px 100%), radial-gradient(circle at 75% 80%, rgba(255,255,255,0.08) 0 1px, transparent 1px 100%)',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        script: ['Great Vibes', 'cursive'],
        body: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
