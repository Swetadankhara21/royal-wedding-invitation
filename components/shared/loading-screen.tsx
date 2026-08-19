'use client';

import { motion } from 'framer-motion';
import { Music2, Sparkles } from 'lucide-react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

type LoadingScreenProps = {
  onEnter: () => void;
};

export function LoadingScreen({ onEnter }: LoadingScreenProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className="bg-royal-surface-loading scalloped-edge fixed inset-0 z-[100] overflow-y-auto"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55 }}
    >
      <div className="absolute inset-0 royal-pattern opacity-25" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(198,162,85,0.12),_transparent_60%)]" />
      {/* min-h-full + flex-center here (rather than on the fixed/scrolling root) so that on
          short viewports, where the content is taller than the screen, it still scrolls into
          view from the top instead of a centered flex item clipping its own overflow. */}
      <div className="relative flex min-h-full items-center justify-center px-4 py-10">
        <motion.div
          className="relative flex max-w-md flex-col items-center gap-5 px-6 text-center"
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="logo-ornament flex h-28 w-28 items-center justify-center border border-gold/45 bg-gold/10 text-5xl text-gold shadow-glow"
            animate={reducedMotion ? { rotate: 0, scale: 1 } : { rotate: [0, 8, -8, 0], scale: [1, 1.04, 0.98, 1] }}
            transition={reducedMotion ? { duration: 0 } : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            गण
          </motion.div>
          <motion.p
            className="font-script text-4xl text-maroon sm:text-5xl"
            animate={reducedMotion ? { opacity: 1 } : { opacity: [0.7, 1, 0.7] }}
            transition={reducedMotion ? { duration: 0 } : { duration: 2.5, repeat: Infinity }}
          >
            ॥ શ્રી ગણેશાય નમઃ ॥
          </motion.p>
          <div>
            <p className="font-display text-2xl tracking-[0.02em] text-maroon sm:text-3xl">શ્વેતા &amp; જીગર</p>
            <p className="mt-2 text-[0.68rem] uppercase tracking-[0.02em] text-ink-light/60">લગ્ન નિમંત્રણ</p>
          </div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.02em] text-ink-light/70">
            <Sparkles className="h-4 w-4 text-gold" />
            સંગીત સાથે શરૂ કરવા ટેપ કરો
          </div>
          <button
            type="button"
            onClick={onEnter}
            className="mt-2 inline-flex items-center gap-3 rounded-full border border-gold/45 bg-gradient-to-r from-gold via-gold-light to-gold px-8 py-4 font-display text-sm uppercase tracking-[0.02em] text-maroon shadow-glow transition hover:scale-[1.02]"
          >
            <Music2 className="h-4 w-4" />
            નિમંત્રણ ખોલો
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
