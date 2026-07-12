'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.14),_transparent_28%),linear-gradient(180deg,_#7B1113,_#130B0A_72%)]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="absolute inset-0 royal-pattern opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,248,238,0.06),_transparent_60%)]" />
      <motion.div
        className="relative flex flex-col items-center gap-6 text-center"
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
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          ॥ श्री गणेशाय नमः ॥
        </motion.p>
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.5em] text-cream/70">
          <Sparkles className="h-4 w-4 text-gold" />
          Luxury Indian Wedding Invitation
        </div>
      </motion.div>
    </motion.div>
  );
}
