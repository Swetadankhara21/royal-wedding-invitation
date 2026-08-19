'use client';

import { motion } from 'framer-motion';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

export function PetalField({ count = 14 }: { count?: number }) {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return null;
  }

  const effectiveCount = isMobile ? Math.ceil(count / 2) : count;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: effectiveCount }).map((_, index) => {
        const scale = 0.7 + (index % 3) * 0.12;
        return (
          <motion.span
            key={index}
            className="petal"
            style={{ left: `${(index * 7 + 8) % 100}%` }}
            initial={{ y: '-12vh', opacity: 0, scale }}
            animate={{ y: '110vh', opacity: [0, 1, 1, 0], scale }}
            transition={{ duration: 15 + index * 0.4, delay: index * 0.5, repeat: Infinity, ease: 'linear' }}
          />
        );
      })}
    </div>
  );
}
