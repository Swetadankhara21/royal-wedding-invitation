'use client';

import { motion } from 'framer-motion';
import { Music2, Sparkles } from 'lucide-react';

type LoadingScreenProps = {
  onEnter: () => void;
};

export function LoadingScreen({ onEnter }: LoadingScreenProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.18),_transparent_30%),linear-gradient(180deg,_#5c1416_0%,_#1a0c0b_55%,_#0f0908_100%)]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55 }}
    >
      <div className="absolute inset-0 royal-pattern opacity-35" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,248,238,0.06),_transparent_60%)]" />
      <motion.div
        className="relative flex max-w-md flex-col items-center gap-5 px-6 text-center"
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="logo-ornament flex h-28 w-28 items-center justify-center border border-gold/35 bg-white/5 text-5xl text-gold shadow-glow"
          animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.04, 0.98, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          गण
        </motion.div>
        <motion.p
          className="font-script text-4xl text-gold sm:text-5xl"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          ॥ श्री गणेशाय नमः ॥
        </motion.p>
        <div>
          <p className="font-display text-2xl tracking-[0.22em] text-cream sm:text-3xl">Shweta &amp; Jigar</p>
          <p className="mt-2 text-[0.68rem] uppercase tracking-[0.35em] text-cream/55">Wedding Invitation</p>
        </div>
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-cream/65">
          <Sparkles className="h-4 w-4 text-gold" />
          Tap to begin with music
        </div>
        <button
          type="button"
          onClick={onEnter}
          className="mt-2 inline-flex items-center gap-3 rounded-full border border-gold/45 bg-gradient-to-r from-gold via-[#f3e2a8] to-gold px-8 py-4 font-display text-sm uppercase tracking-[0.28em] text-maroon shadow-glow transition hover:scale-[1.02]"
        >
          <Music2 className="h-4 w-4" />
          Open Invitation
        </button>
      </motion.div>
    </motion.div>
  );
}
