'use client';

import { motion } from 'framer-motion';

export function MandapIllustration() {
  return (
    <div className="relative mx-auto h-64 w-full max-w-md">
      <motion.div
        className="absolute inset-x-10 bottom-0 h-5 rounded-full bg-gold/35 blur-2xl"
        animate={{ opacity: [0.4, 0.9, 0.4], scale: [1, 1.08, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div className="absolute left-8 right-8 top-10 h-36 rounded-t-[120px] border border-gold/30 bg-maroon/25 shadow-royal" />
      <motion.div
        className="absolute left-16 top-12 h-24 w-4 rounded-full bg-gold"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute right-16 top-12 h-24 w-4 rounded-full bg-gold"
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 3.4, repeat: Infinity }}
      />
      <div className="absolute left-12 right-12 top-20 h-2 rounded-full bg-gold/80" />
      <motion.div
        className="absolute left-1/2 top-10 h-28 w-28 -translate-x-1/2 rounded-full border border-gold/40 bg-[radial-gradient(circle,_rgba(255,248,238,0.8),_rgba(212,175,55,0.3),_transparent_72%)]"
        animate={{ rotate: [0, 4, -4, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <div className="absolute inset-x-20 top-5 h-10 rounded-full bg-[radial-gradient(circle,_rgba(212,175,55,0.32),_transparent_70%)] blur-md" />
      <div className="absolute left-10 top-16 h-28 w-10 rounded-b-[28px] rounded-t-[16px] border border-gold/35 bg-gradient-to-b from-gold/30 to-transparent" />
      <div className="absolute right-10 top-16 h-28 w-10 rounded-b-[28px] rounded-t-[16px] border border-gold/35 bg-gradient-to-b from-gold/30 to-transparent" />
    </div>
  );
}
