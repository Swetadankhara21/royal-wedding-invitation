'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/shared/section-heading';
import { FallbackImage } from '@/components/shared/fallback-image';
import type { WeddingData } from '@/data/wedding';
import { ChevronDown } from 'lucide-react';

type BlessingsSectionProps = {
  data: WeddingData;
  onNext: () => void;
};

export function BlessingsSection({ data, onNext }: BlessingsSectionProps) {
  return (
    <div className="relative min-h-[100svh] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(59,36,24,0.9),_rgba(19,11,10,1))]" />
      <div className="absolute inset-0 royal-pattern opacity-25" />
      <div className="absolute left-1/2 top-10 h-48 w-48 -translate-x-1/2 rounded-full bg-gold/10 blur-[100px]" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8">
        <SectionHeading
          label="Family Blessings"
          title="Sacred Grace"
          subtitle="A deep bow to the blessings that guide this family and illuminate the path ahead."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {data.blessings.map((blessing, index) => (
            <motion.article
              key={blessing.title}
              className="glass-panel gold-border overflow-hidden rounded-[1.75rem] shadow-royal sm:rounded-[2rem]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
            >
              <div className="relative h-72">
                <FallbackImage sources={blessing.image} alt={blessing.title} fill sizes="(max-width: 768px) 100vw, 50vw" priority={index === 0} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-script text-3xl text-gold sm:text-4xl">{blessing.title}</p>
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-sm leading-7 text-cream/76">{blessing.message}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <button
          type="button"
          onClick={onNext}
          className="mx-auto inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-5 py-3 text-[0.7rem] uppercase tracking-[0.25em] text-cream transition hover:bg-white/10 sm:px-6 sm:text-sm sm:tracking-[0.3em]"
        >
          Wedding Functions Timeline
          <ChevronDown className="h-4 w-4 text-gold" />
        </button>
      </div>
    </div>
  );
}
