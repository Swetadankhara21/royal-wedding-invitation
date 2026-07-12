'use client';

import { motion } from 'framer-motion';

export function PetalField({ count = 14 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, index) => (
        <motion.span
          key={index}
          className="petal"
          style={{
            left: `${(index * 7 + 8) % 100}%`,
            animationDuration: `${12 + (index % 5) * 2}s`,
            animationDelay: `${index * 0.5}s`,
            transform: `scale(${0.7 + (index % 3) * 0.12})`,
          }}
          initial={{ y: '-12vh', opacity: 0 }}
          animate={{ y: '110vh', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 15 + index * 0.4, repeat: Infinity, ease: 'linear' }}
        />
      ))}
    </div>
  );
}
