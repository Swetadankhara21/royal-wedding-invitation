'use client';

import { motion } from 'framer-motion';

export function FlowerRain({ count = 16 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute h-4 w-4 rounded-full bg-gradient-to-br from-gold via-white/90 to-maroon/30 blur-[1px]"
          style={{
            left: `${(index * 11 + 4) % 100}%`,
            top: '-5%',
          }}
          animate={{
            y: ['0vh', '115vh'],
            x: [0, index % 2 ? 16 : -16, 0],
            rotate: [0, 180, 360],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 12 + (index % 4) * 1.8,
            delay: index * 0.4,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
