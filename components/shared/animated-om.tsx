'use client';

import { motion } from 'framer-motion';

export function AnimatedOm() {
  return (
    <motion.div 
      className="logo-ornament mx-auto flex h-24 w-24 items-center justify-center border border-gold/40 text-5xl text-gold shadow-glow sm:h-36 sm:w-36 sm:text-7xl"
      animate={{ rotate: [0, 4, -4, 0], scale: [1, 1.06, 0.98, 1] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      ॐ
    </motion.div>
  );
}
