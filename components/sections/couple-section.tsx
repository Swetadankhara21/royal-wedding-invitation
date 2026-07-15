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
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,_rgba(212,175,55,0.16),_transparent_34%),radial-gradient(circle_at_90%_100%,_rgba(123,17,19,0.35),_transparent_40%),linear-gradient(180deg,_#1a0e0c_0%,_#120908_48%,_#2a1612_100%)]" />
      <div className="absolute inset-0 royal-pattern opacity-25" />
      <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-gold/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-maroon/25 blur-[120px]" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8">
        <SectionHeading
          label="Bride & Groom"
          title={`${data.couple.brideName} ✦ ${data.couple.groomName}`}
          subtitle="With sacred blessings, two families unite in love, devotion, and an everlasting promise."
        />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <motion.div
            className="gold-border overflow-hidden rounded-[2rem] border border-gold/25 bg-ink/40 p-3 shadow-royal sm:p-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <Swiper modules={[Autoplay, EffectFade]} effect="fade" autoplay={{ delay: 3500, disableOnInteraction: false }} className="rounded-[1.35rem] sm:rounded-[1.5rem]">
              {data.gallery.couple.map((src, index) => (
                <SwiperSlide key={src}>
                  <div className="relative h-[24rem] overflow-hidden rounded-[1.35rem] sm:h-[30rem] sm:rounded-[1.5rem]">
                    <FallbackImage
                      sources={[src]}
                      alt={`Wedding couple image ${index + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      fitClassName="object-cover object-[center_20%]"
                      imageClassName="bg-[#120b0a]"
                      showTint={false}
                      priority
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                      <p className="font-script text-3xl text-gold sm:text-4xl">
                        {data.couple.brideName} & {data.couple.groomName}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          <div className="space-y-5">
            <motion.div
              className="rounded-[1.75rem] border border-gold/25 bg-[linear-gradient(160deg,rgba(255,248,238,0.1),rgba(123,17,19,0.18)_55%,rgba(19,11,10,0.55))] p-5 shadow-royal sm:rounded-[2rem] sm:p-7"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center justify-center gap-3 text-gold">
                <Heart className="h-4 w-4 fill-current" />
                <span className="text-[0.65rem] uppercase tracking-[0.4em]">Sacred Union</span>
                <Heart className="h-4 w-4 fill-current" />
              </div>

              <div className="mt-6 space-y-6 text-center">
                <div>
                  <p className="font-script text-4xl text-gold sm:text-5xl">{data.couple.brideName}</p>
                  <h3 className="mt-2 font-display text-lg tracking-[0.12em] text-cream sm:text-xl">
                    {data.couple.brideFullName}
                  </h3>
                  <p className="mt-3 text-[0.68rem] uppercase tracking-[0.28em] text-cream/55">Beloved Daughter Of</p>
                  <p className="mt-2 text-sm leading-7 text-cream/85 sm:text-base">
                    {data.family.brideFather}
                    <br />
                    &amp; {data.family.brideMother}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/70" />
                  <span className="font-script text-3xl text-gold">with</span>
                  <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/70" />
                </div>

                <div>
                  <p className="font-script text-4xl text-gold sm:text-5xl">{data.couple.groomName}</p>
                  <h3 className="mt-2 font-display text-lg tracking-[0.12em] text-cream sm:text-xl">
                    {data.couple.groomFullName}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-cream/70">
                    Together forever under divine blessings, family love, and a promise sealed in gold.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-sm text-cream/75">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-2">
                  <CalendarDays className="h-4 w-4 text-gold" />
                  {data.couple.weddingDate}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  <Sparkles className="h-4 w-4 text-gold" />
                  {data.venue.name}, {data.venue.city}
                </span>
              </div>
            </motion.div>

            <motion.div
              className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 shadow-royal sm:rounded-[2rem] sm:p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <p className="text-center font-script text-4xl text-gold">Countdown</p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
                {[
                  ['Days', countdown.days],
                  ['Hours', countdown.hours],
                  ['Minutes', countdown.minutes],
                  ['Seconds', countdown.seconds],
                ].map(([label, value]) => (
                  <div key={String(label)} className="rounded-2xl border border-gold/15 bg-ink/40 px-3 py-4">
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
                'inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/40 bg-gradient-to-r from-maroon via-[#8f1a1d] to-maroon px-6 py-4 font-display text-sm uppercase tracking-[0.3em] text-cream shadow-royal transition hover:brightness-110',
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
