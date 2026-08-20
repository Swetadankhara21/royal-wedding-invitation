'use client';

import type { Ref } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/shared/section-heading';
import { FallbackImage } from '@/components/shared/fallback-image';
import { StepShell } from '@/components/sections/step-shell';
import type { WeddingData } from '@/data/wedding';
import { ChevronDown } from 'lucide-react';

type BlessingsSectionProps = {
  data: WeddingData;
  onNext: () => void;
  ref?: Ref<HTMLElement>;
};

export function BlessingsSection({ data, onNext, ref }: BlessingsSectionProps) {
  return (
    <StepShell ref={ref}>
      <div className="absolute left-1/2 top-10 h-48 w-48 -translate-x-1/2 rounded-full bg-gold/10 blur-[100px]" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8">
        <SectionHeading
          label="પારિવારિક આશીર્વાદ"
          title="પવિત્ર કૃપા"
          subtitle="આ પરિવારને માર્ગદર્શન આપતા અને આગળના માર્ગને ઉજાળતા આશીર્વાદને ભાવભીની વંદના."
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {data.blessings.map((blessing, index) => (
            <motion.article
              key={blessing.title}
              className="glass-panel gold-border overflow-hidden rounded-[1.25rem] shadow-royal sm:rounded-[2rem]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
            >
              <div className="relative h-40 sm:h-64 md:h-80">
                <FallbackImage sources={blessing.image} alt={blessing.title} fill sizes="(max-width: 768px) 50vw, 50vw" priority={index === 0} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-2 sm:p-5">
                  <p className="font-script text-lg text-gold sm:text-3xl md:text-4xl">{blessing.title}</p>
                </div>
              </div>
              <div className="p-2.5 sm:p-6">
                <p className="text-[0.68rem] leading-5 text-ink-light/80 sm:text-sm sm:leading-7">{blessing.message}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <button
          type="button"
          onClick={onNext}
          className="mx-auto inline-flex items-center gap-2 rounded-full border border-gold/40 bg-maroon/5 px-5 py-3 text-[0.7rem] uppercase tracking-[0.02em] text-maroon transition hover:bg-maroon/10 sm:px-6 sm:text-sm"
        >
          યુગલને મળો
          <ChevronDown className="h-4 w-4 text-gold" />
        </button>
      </div>
    </StepShell>
  );
}
