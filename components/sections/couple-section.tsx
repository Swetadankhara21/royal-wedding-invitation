'use client';

import { motion } from 'framer-motion';
import { Heart, CalendarDays, Sparkles } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { FallbackImage } from '@/components/shared/fallback-image';
import { SectionHeading } from '@/components/shared/section-heading';
import { useCountdown } from '@/hooks/use-countdown';
import type { WeddingData } from '@/data/wedding';
import { cn } from '@/utils/class-name';

type CoupleSectionProps = {
  data: WeddingData;
  onNext: () => void;
};

export function CoupleSection({ data, onNext }: CoupleSectionProps) {
  const countdown = useCountdown(data.couple.weddingDateISO);

  return (
    <div className="relative min-h-[100svh] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.12),_transparent_30%),linear-gradient(180deg,_rgba(19,11,10,0.96),_rgba(59,36,24,0.88))]" />
      <div className="absolute inset-0 royal-pattern opacity-30" />
      <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-gold/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-maroon/20 blur-[120px]" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8">
        <SectionHeading
          label="Bride & Groom"
          title={`${data.couple.brideName} + ${data.couple.groomName}`}
          subtitle="Two hearts, one royal promise, and a celebration wrapped in gold, devotion, and timeless elegance."
        />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <motion.div
            className="glass-panel gold-border overflow-hidden rounded-[2rem] p-4 shadow-royal"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
              <Swiper modules={[Autoplay, EffectFade]} effect="fade" autoplay={{ delay: 3500, disableOnInteraction: false }} className="rounded-[1.35rem] sm:rounded-[1.5rem]">
                {data.gallery.couple.map((src, index) => (
                  <SwiperSlide key={src}>
                  <div className="relative h-[24rem] overflow-hidden rounded-[1.35rem] sm:h-[28rem] sm:rounded-[1.5rem]">
                    <FallbackImage
                      sources={[src]}
                      alt={`Wedding couple image ${index + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      fitClassName="object-contain"
                      imageClassName="bg-[#120b0a]"
                      showTint={false}
                      priority
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          <div className="space-y-5">
            <motion.div
              className="glass-panel gold-border rounded-[1.75rem] p-5 shadow-royal sm:rounded-[2rem] sm:p-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 text-gold">
                <Heart className="h-5 w-5 fill-current" />
                <span className="text-xs uppercase tracking-[0.35em]">Together Forever</span>
                <Heart className="h-5 w-5 fill-current" />
              </div>
              <h3 className="mt-4 font-display text-2xl tracking-[0.18em] text-cream sm:text-3xl">{data.couple.brideName}</h3>
              <p className="mt-2 text-sm leading-7 text-cream/70">
                Shweta, wrapped in grace and elegance, steps into a beautiful new beginning with a heart full of
                dreams and devotion.
              </p>
              <div className="my-6 h-px ornamental-line opacity-80" />
              <h3 className="font-display text-2xl tracking-[0.18em] text-cream sm:text-3xl">{data.couple.groomName}</h3>
              <p className="mt-2 text-sm leading-7 text-cream/70">
                Jigar, poised for a lifetime of love, family, and cherished memories under the blessings of the
                divine.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-cream/75">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  <CalendarDays className="h-4 w-4 text-gold" />
                  {data.couple.weddingDate}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  <Sparkles className="h-4 w-4 text-gold" />
                  Royal Celebration
                </span>
              </div>
            </motion.div>

            <motion.div
              className="glass-panel gold-border rounded-[1.75rem] p-5 shadow-royal sm:rounded-[2rem] sm:p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <p className="font-script text-4xl text-gold">Countdown</p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
                {[
                  ['Days', countdown.days],
                  ['Hours', countdown.hours],
                  ['Minutes', countdown.minutes],
                  ['Seconds', countdown.seconds],
                ].map(([label, value]) => (
                  <div key={String(label)} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-4">
                    <div className="font-display text-2xl text-cream sm:text-3xl">{String(value).padStart(2, '0')}</div>
                    <div className="mt-1 text-[0.65rem] uppercase tracking-[0.3em] text-cream/60">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <button
              type="button"
              onClick={onNext}
              className={cn(
                'inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/35 bg-maroon/70 px-6 py-4 font-display text-sm uppercase tracking-[0.3em] text-cream shadow-royal transition hover:bg-maroon',
              )}
            >
              Continue to Wedding Functions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
