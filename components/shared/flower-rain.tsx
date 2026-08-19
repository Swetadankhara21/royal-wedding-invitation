'use client';

import { motion } from 'framer-motion';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

export function FlowerRain({ count = 16 }: { count?: number }) {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return null;
  }

  const effectiveCount = isMobile ? Math.ceil(count / 2) : count;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: effectiveCount }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute h-4 w-4 rounded-full bg-gradient-to-br from-maroon via-gold to-rose/50 blur-[1px]"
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
