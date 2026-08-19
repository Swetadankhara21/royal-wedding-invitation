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
        // Repointed from the original maroon/gold "royal" palette to the sage-teal +
        // brass-gold card reference (Dudhat Parivar sample). Token *names* stay the
        // same on purpose — every component already styles itself with text-maroon,
        // border-gold/40, bg-maroon/5, etc. — so retinting here recolors the whole
        // site without touching each component's classNames.
        gold: '#C6A255',
        'gold-light': '#E9DAB2',
        maroon: '#2C5945',
        'maroon-deep': '#14302A',
        cream: '#F1F5EC',
        brown: '#3A1F18',
        ink: '#0B120F',
        'ink-light': '#182420',
        rose: '#C9748A',
      },
      boxShadow: {
        royal: '0 14px 40px rgba(44, 89, 69, 0.14), 0 2px 10px rgba(20, 48, 42, 0.08)',
        glow: '0 0 24px rgba(198, 162, 85, 0.38)',
        depth: '0 20px 45px rgba(20, 48, 42, 0.16), 0 0 0 1px rgba(198, 162, 85, 0.18)',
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
          'radial-gradient(circle at top, rgba(198,162,85,0.28), transparent 30%), linear-gradient(180deg, rgba(44,89,69,0.95), rgba(11,18,15,1))',
        'cream-gradient':
          'linear-gradient(180deg, rgba(241,245,236,1), rgba(233,218,178,1))',
        pattern:
          'radial-gradient(circle at 25% 20%, rgba(198,162,85,0.16) 0 1px, transparent 1px 100%), radial-gradient(circle at 75% 80%, rgba(255,255,255,0.08) 0 1px, transparent 1px 100%)',
      },
      fontFamily: {
        // Baloo Bhai 2 is the bold, rounded Gujarati display face — the closest
        // Google Font match to the reference card's festive hand-lettered titles
        // ("શુભ વિવાહ", "સપ્તપદી ઉત્સવ"). Latin fallbacks stay so the odd stray
        // Latin glyph (digits, ✦) still renders something reasonable.
        display: ['Baloo Bhai 2', 'Noto Serif Gujarati', 'Cormorant Garamond', 'Georgia', 'serif'],
        script: ['Baloo Bhai 2', 'Noto Serif Gujarati', 'Great Vibes', 'cursive'],
        body: ['Manrope', 'Noto Serif Gujarati', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
