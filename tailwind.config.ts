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
        gold: '#D4AF37',
        maroon: '#7B1113',
        cream: '#FFF8EE',
        brown: '#3B2418',
        ink: '#130B0A',
      },
      boxShadow: {
        royal: '0 20px 80px rgba(122, 17, 19, 0.22)',
        glow: '0 0 50px rgba(212, 175, 55, 0.35)',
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
      },
      animation: {
        floaty: 'floaty 9s ease-in-out infinite',
        shimmer: 'shimmer 5s linear infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        petalFall: 'petalFall 16s linear infinite',
        cursorGlow: 'cursorGlow 1.8s ease-in-out infinite',
      },
      backgroundImage: {
        'royal-gradient':
          'radial-gradient(circle at top, rgba(212,175,55,0.26), transparent 30%), linear-gradient(180deg, rgba(123,17,19,0.95), rgba(19,11,10,1))',
        'cream-gradient':
          'linear-gradient(180deg, rgba(255,248,238,1), rgba(255,244,226,1))',
        pattern:
          'radial-gradient(circle at 25% 20%, rgba(212,175,55,0.16) 0 1px, transparent 1px 100%), radial-gradient(circle at 75% 80%, rgba(255,255,255,0.08) 0 1px, transparent 1px 100%)',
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
